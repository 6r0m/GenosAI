"""The opt-in Brave path fails closed and never targets an operator tab."""
import sys
import unittest
from pathlib import Path
from unittest.mock import MagicMock, patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/drive-browser/scripts"))
import brave_session as brave


class BraveSession(unittest.TestCase):
    @patch.object(brave, "HTTPConnection")
    @patch.object(brave.subprocess, "run")
    @patch.object(brave.sys, "platform", "win32")
    def test_only_verified_listener_with_discovery_disabled(self, run, http):
        for port in (0, -1, 65536, True, "9222", "9222;exit"):
            with self.subTest(port=port), self.assertRaises(ValueError):
                brave._endpoint(port)
        run.assert_not_called()
        run.return_value.returncode = 1
        with self.assertRaises(RuntimeError):
            brave._endpoint(12345)
        http.assert_not_called()
        run.return_value.returncode = 0
        response = http.return_value.getresponse.return_value
        for status in (200, 302, 500):
            response.status = status
            with self.assertRaises(RuntimeError):
                brave._endpoint(12345)
        response.status = 404
        self.assertEqual(brave._endpoint(12345), "ws://127.0.0.1:12345/devtools/browser")
        http.assert_called_with("127.0.0.1", 12345, timeout=3)
        http.return_value.request.assert_called_with("GET", "/json/version")
        self.assertEqual(http.return_value.close.call_count, 4)

    def test_declined_connection_stops_after_one_request(self):
        api = MagicMock()
        driver = api.sync_playwright.return_value.__enter__.return_value
        connect = driver.chromium.connect_over_cdp
        connect.side_effect = PermissionError("declined")
        with patch.dict(sys.modules, {"playwright.sync_api": api}), \
                patch.object(brave, "_endpoint", return_value="ws://127.0.0.1:12345/devtools/browser"):
            with self.assertRaises(PermissionError), brave.brave_page(12345):
                self.fail("Unexpected tab after refusal")
        connect.assert_called_once_with("ws://127.0.0.1:12345/devtools/browser",
                                        no_defaults=True, timeout=60000)
        api.sync_playwright.return_value.__exit__.assert_called_once()

    def test_close_only_owned_target_even_on_race_or_failure(self):
        for observed in ("other", "ours"):
            with self.subTest(observed=observed):
                browser, context = MagicMock(), MagicMock()
                browser.contexts = [context]
                client = browser.new_browser_cdp_session.return_value
                client.send.return_value = {"targetId": "ours"}
                session = context.new_cdp_session.return_value
                session.send.return_value = {"targetInfo": {"targetId": observed}}
                with self.assertRaisesRegex(RuntimeError, "different tab" if observed == "other" else "task failed"):
                    with brave._background_tab(browser):
                        self.assertEqual(observed, "ours")
                        raise RuntimeError("task failed")
                self.assertEqual(client.send.call_count, 2)
                client.send.assert_any_call("Target.createTarget", {
                    "url": "about:blank", "background": True, "focus": False,
                })
                client.send.assert_called_with("Target.closeTarget", {"targetId": "ours"})
                client.detach.assert_called_once()
                browser.close.assert_not_called()
