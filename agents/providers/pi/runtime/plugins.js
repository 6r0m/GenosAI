import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {imageEngine} from './image-engine.js';

const compactToolsPackage = '@nicknisi/pi-compact-tools';
const compactToolsShared = '@nicknisi/pi-shared';
const compactToolsUnavailable = 'pinned compact-tools runtime dependency missing or invalid; run make install PROVIDER=pi RUNTIME=1';

export function compactToolsEntrypoint(cli) {
  if (!cli) throw Error(compactToolsUnavailable);
  const modules = path.resolve(path.dirname(cli), '../../../..');
  const lock = JSON.parse(fs.readFileSync(new URL('./install-lock/package-lock.json', import.meta.url), 'utf8'));
  for (const [name, entry] of [[compactToolsPackage, 'index.ts'], [compactToolsShared, 'dist/index.js']]) {
    const version = lock.packages?.[`node_modules/${name}`]?.version;
    const dir = path.join(modules, name);
    const entrypoint = path.join(dir, entry);
    const manifest = path.join(dir, 'package.json');
    if (!version || !fs.lstatSync(path.dirname(dir), {throwIfNoEntry:false})?.isDirectory() ||
        !fs.lstatSync(dir, {throwIfNoEntry:false})?.isDirectory() ||
        !fs.lstatSync(path.dirname(entrypoint), {throwIfNoEntry:false})?.isDirectory() ||
        !fs.lstatSync(manifest, {throwIfNoEntry:false})?.isFile() ||
        !fs.lstatSync(entrypoint, {throwIfNoEntry:false})?.isFile()) throw Error(compactToolsUnavailable);
    let installed;
    try { installed = JSON.parse(fs.readFileSync(manifest, 'utf8')); }
    catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
      throw Error(compactToolsUnavailable, {cause:error});
    }
    if (installed?.name !== name || installed.version !== version) {
      throw Error(compactToolsUnavailable);
    }
  }
  return path.join(modules, compactToolsPackage, 'index.ts');
}

const imageBudgetKeys = new Set([
  'maxRequestBytes', 'maxImages', 'maxInlineImageBytes', 'maxImageDimension',
  'denseImageCount', 'denseImageDimension', 'protectRecent', 'compress',
  'compressMaxDimension', 'compressMaxBytes',
]);
const registry = {
  'compact-tools': {
    runtimeEntrypoint: compactToolsEntrypoint,
    routeOptions: false,
    validateOptions(options) {
      if (Object.keys(options).length) throw Error('compact-tools has no options');
    },
  },
  'image-budget': {
    entrypoint: fileURLToPath(new URL('../plugins/image-budget.ts', import.meta.url)),
    validateOptions(options) {
      for (const [key, value] of Object.entries(options)) {
        if (!imageBudgetKeys.has(key)) throw Error('unknown image-budget option: ' + key);
        if (key === 'compress' ? typeof value !== 'boolean' : !Number.isSafeInteger(value) || value < (key === 'protectRecent' ? 0 : 1)) {
          throw Error('invalid image-budget option: ' + key);
        }
      }
    },
    validateSelection(options) {
      for (const key of ['maxRequestBytes', 'maxImages']) {
        if (!Object.hasOwn(options, key)) throw Error('image-budget requires ' + key);
      }
      if (Object.hasOwn(options, 'denseImageCount') !== Object.hasOwn(options, 'denseImageDimension')) {
        throw Error('image-budget requires denseImageCount and denseImageDimension together');
      }
      if (options.denseImageDimension > (options.maxImageDimension ?? 2000)) {
        throw Error('denseImageDimension must not exceed maxImageDimension');
      }
      if (options.protectRecent > options.maxImages) throw Error('protectRecent must not exceed maxImages');
    },
    validateModel(model) {
      if (model.api !== 'openai-completions' || !model.input?.includes('image')) {
        throw Error('image-budget requires a supported OpenAI-compatible image model');
      }
    },
  },
};
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);

export function pluginOptions(input = {}, definitions = registry) {
  if (!object(input)) throw Error('Pi plugins must be an object');
  return Object.fromEntries(Object.entries(input).map(([id, options]) => {
    if (!Object.hasOwn(definitions, id)) throw Error('unknown managed Pi plugin: ' + id);
    if (!object(options)) throw Error('Pi plugin options must be an object: ' + id);
    definitions[id].validateOptions(options);
    return [id, {...options}];
  }));
}

export function selectPlugins(global, profile, definitions = registry) {
  return Object.fromEntries(Object.keys(definitions)
    .filter(id => Object.hasOwn(global, id) || Object.hasOwn(profile, id))
    .map(id => {
      const options = {...global[id], ...profile[id]};
      definitions[id].validateSelection?.(options);
      return [id, options];
    }));
}

export function pluginLaunch(plugins, model, profile, definitions = registry, runtime) {
  const selected = Object.keys(plugins);
  const entries = selected.flatMap(id => {
    const definition = definitions[id];
    definition.validateModel?.(model);
    if (definition.runtimeEntrypoint && !runtime) return [];
    const entrypoint = definition.runtimeEntrypoint ? definition.runtimeEntrypoint(runtime.cli) : definition.entrypoint;
    if (!fs.statSync(entrypoint).isFile()) throw Error('missing managed Pi plugin: ' + id);
    return [entrypoint];
  });
  if (!selected.some(id => definitions[id].routeOptions !== false)) return {entries, options: ''};
  const route = {provider: model.provider, id: model.id, api: model.api, baseUrl: normalizeEndpoint(model.baseUrl)};
  const engine = runtime?.base && Object.hasOwn(plugins,'image-budget') ? imageEngine(runtime.base,runtime.root) : undefined;
  return {entries, options: JSON.stringify({route, plugins, profile, engine})};
}

export function normalizeEndpoint(value) {
  const url = new URL(value);
  if (url.username || url.password || url.search || url.hash ||
      !(url.protocol === 'https:' || (url.protocol === 'http:' && url.hostname === '127.0.0.1'))) {
    throw Error('managed Pi plugin requires a plain HTTPS or loopback HTTP endpoint');
  }
  return url.origin + url.pathname.replace(/\/+$/, '');
}

export async function checkNativeArgs(cli, args) {
  const packageDir = path.resolve(path.dirname(cli), '../..');
  const {parseArgs} = await import(pathToFileURL(path.join(packageDir, 'dist/cli/args.js')));
  const parsed = parseArgs(args);
  if (parsed.noExtensions) throw Error('managed Pi requires its permission extension; remove --no-extensions or -ne');
  for (const source of parsed.extensions ?? []) {
    if (source.startsWith('builtin:')) continue;
    if ((!path.isAbsolute(source) && !/^\.{1,2}[\\/]/.test(source)) ||
        /^(?:[\\/]{2})/.test(source) || !fs.existsSync(source)) {
      throw Error('managed Pi requires an existing explicit local extension path');
    }
  }
}
