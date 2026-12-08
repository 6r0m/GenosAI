import path from 'node:path';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const [index,root,agentDir]=process.argv.slice(2);
const {DefaultResourceLoader,SettingsManager,SessionManager,ModelRuntime,createAgentSession}=await import(pathToFileURL(index));
const loader=new DefaultResourceLoader({cwd:root,agentDir,settingsManager:SettingsManager.create(root,agentDir)});
await loader.reload();
assert.deepEqual(loader.getExtensions().errors,[]);
const skills=loader.getSkills().skills;
const skillRoot=path.join(root,'skills');
const expectedSkills=fs.readdirSync(skillRoot,{withFileTypes:true})
 .filter(entry=>entry.isDirectory()&&entry.name!=='synced')
 .map(entry=>path.join(skillRoot,entry.name,'SKILL.md'))
 .filter(file=>fs.existsSync(file));
assert.deepEqual(skills.map(skill=>path.resolve(skill.filePath)).sort(),expectedSkills.sort());
assert.ok(skills.every(s=>!s.filePath.replaceAll('\\','/').includes('/synced/')));
const architect=skills.find(s=>s.name==='architect');
assert.ok(fs.existsSync(path.resolve(path.dirname(architect.filePath),'../.shared/review-contract.md')));
const instructions=loader.getAgentsFiles().agentsFiles;
assert.ok(instructions.some(f=>path.resolve(f.path)===path.resolve(agentDir,'AGENTS.md')));
assert.ok(instructions.some(f=>path.resolve(f.path)===path.resolve(root,'AGENTS.md')));
const modelRuntime=await ModelRuntime.create({authPath:path.join(agentDir,'auth.json'),modelsPath:path.join(agentDir,'models.json'),allowModelNetwork:false,refreshOnCreate:false});
const {session}=await createAgentSession({cwd:root,agentDir,modelRuntime,resourceLoader:loader,sessionManager:SessionManager.inMemory(root)});
const errors=[],notices=[];
await session.bindExtensions({onError:e=>errors.push(e),uiContext:{...session.extensionRunner.createContext().ui,notify:(message)=>notices.push(message)}});
const command=session.extensionRunner.getCommand('guard-status');assert.ok(command);
await command.handler('',session.extensionRunner.createCommandContext());
assert.deepEqual(errors,[]);
const health=JSON.parse(notices.at(-1));assert.equal(health.healthy,true);
assert.equal((await session.extensionRunner.emitToolCall({type:'tool_call',toolName:'bash',toolCallId:'no-model-check',input:{command:'git add -A'}})).block,true);
console.log(JSON.stringify({platform:process.platform,skills:skills.map(s=>s.name),instructions:instructions.length,healthy:health.healthy,shell:health.shell,interpreter:health.interpreter}));
session.dispose();
