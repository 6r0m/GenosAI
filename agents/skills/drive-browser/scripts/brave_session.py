"""Use one background tab in a running, operator-approved Brave on Windows."""
from contextlib import contextmanager
from http.client import HTTPConnection
import subprocess
import sys


def _check_listener(port):
    if type(port) is not int or not 1 <= port <= 65535:
        raise ValueError("Supply the port displayed by Brave")
    if sys.platform != "win32":
        raise RuntimeError("Run the Brave connection with native Windows Python")
    # Browser.getVersion alone cannot distinguish Brave from Chrome.
    check = r"""
$ErrorActionPreference = 'Stop'
$listeners = @(Get-NetTCPConnection -State Listen -LocalPort PORT_NUMBER)
if ($listeners.Count -ne 1 -or $listeners[0].LocalAddress -ne '127.0.0.1') { exit 1 }
$owner = Get-CimInstance Win32_Process -Filter "ProcessId=$($listeners[0].OwningProcess)"
if ($owner.Name -ne 'brave.exe' -or !$owner.CommandLine -or
    $owner.CommandLine -match '--remote-debugging-(port|pipe)|--type=') { exit 1 }
$sig = Get-AuthenticodeSignature -LiteralPath $owner.ExecutablePath
if ($sig.Status -ne 'Valid' -or
    $sig.SignerCertificate.GetNameInfo('SimpleName', $false) -ne 'Brave Software, Inc.') { exit 1 }
""".replace("PORT_NUMBER", str(port))
    result = subprocess.run(
        ["powershell.exe", "-NoProfile", "-NonInteractive", "-Command", check],
        capture_output=True, timeout=15,
    )
    if result.returncode:
        raise RuntimeError("Cannot verify a signed Brave loopback listener without debugging flags")


def _endpoint(port):
    _check_listener(port)
    # Chromium's per-connection approval mode disables HTTP discovery.
    connection = HTTPConnection("127.0.0.1", port, timeout=3)
    try:
        connection.request("GET", "/json/version")
        if connection.getresponse().status != 404:
            raise RuntimeError("Expected Brave's approval mode with HTTP discovery disabled")
    finally:
        connection.close()
    return f"ws://127.0.0.1:{port}/devtools/browser"


@contextmanager
def _background_tab(browser):
    context, = browser.contexts
    client = browser.new_browser_cdp_session()
    target = None
    try:
        with context.expect_page(timeout=10000) as opened:
            target = client.send("Target.createTarget", {
                "url": "about:blank", "background": True, "focus": False,
            })["targetId"]
        page = opened.value
        session = context.new_cdp_session(page)
        if session.send("Target.getTargetInfo")["targetInfo"]["targetId"] != target:
            raise RuntimeError("A different tab opened concurrently")
        yield page
    finally:
        if target is not None:
            client.send("Target.closeTarget", {"targetId": target})
        client.detach()


@contextmanager
def brave_page(port):
    """Request approval once. Disconnect on exit without closing the browser."""
    from playwright.sync_api import sync_playwright

    endpoint = _endpoint(port)
    with sync_playwright() as driver:
        browser = driver.chromium.connect_over_cdp(endpoint, no_defaults=True, timeout=60000)
        with _background_tab(browser) as page:
            yield page
