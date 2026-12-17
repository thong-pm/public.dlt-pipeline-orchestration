import unittest
from unittest.mock import MagicMock, patch
import requests

from utils.retry import is_fragile_api_error, retrying_get, retrying_post


def _mock_response(status_code: int, headers=None) -> MagicMock:
    res = MagicMock(spec=requests.Response)
    res.status_code = status_code
    res.headers = headers or {}
    if status_code >= 400:
        err = requests.exceptions.HTTPError(f"HTTP {status_code}", response=res)
        res.raise_for_status.side_effect = err
    else:
        res.raise_for_status.return_value = None
    return res


class TestRetryClassifier(unittest.TestCase):
    def test_retries_network_errors_without_response(self):
        self.assertTrue(is_fragile_api_error(requests.exceptions.Timeout("timed out")))
        self.assertTrue(is_fragile_api_error(requests.exceptions.ConnectionError("reset")))

    def test_retries_transient_http_statuses_only(self):
        for code in (429, 500, 502, 503, 504):
            err = requests.exceptions.HTTPError(response=_mock_response(code))
            self.assertTrue(is_fragile_api_error(err), f"Expected retry for {code}")

        for code in (400, 401, 403, 404):
            err = requests.exceptions.HTTPError(response=_mock_response(code))
            self.assertFalse(is_fragile_api_error(err), f"Expected fail-fast for {code}")


class TestRetryingRequests(unittest.TestCase):
    @patch("time.sleep", return_value=None)
    @patch("utils.retry.requests.get")
    def test_retrying_get_handles_429_and_recovers(self, mock_get, mock_sleep):
        mock_get.side_effect = [
            _mock_response(429, {"Retry-After": "2"}),
            _mock_response(429, {"Retry-After": "Wed, 21 Oct 2026 07:28:00 GMT"}),
            _mock_response(200),
        ]
        res = retrying_get("https://example.com/api")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(mock_get.call_count, 3)
        mock_sleep.assert_any_call(2)
        mock_sleep.assert_any_call(3)

    @patch("time.sleep", return_value=None)
    @patch("utils.retry.requests.get")
    def test_retrying_get_fails_fast_on_client_error(self, mock_get, _mock_sleep):
        res_401 = _mock_response(401)
        mock_get.return_value = res_401
        res = retrying_get("https://example.com/api")
        self.assertEqual(res.status_code, 401)
        self.assertEqual(mock_get.call_count, 1)

    @patch("time.sleep", return_value=None)
    @patch("utils.retry.requests.get")
    def test_retrying_get_exhausts_5_attempts_on_500(self, mock_get, _mock_sleep):
        mock_get.return_value = _mock_response(500)
        with self.assertRaises(requests.exceptions.HTTPError):
            retrying_get("https://example.com/api")
        self.assertEqual(mock_get.call_count, 5)

    @patch("time.sleep", return_value=None)
    @patch("utils.retry.requests.post")
    def test_retrying_post_recovers_from_502(self, mock_post, _mock_sleep):
        mock_post.side_effect = [_mock_response(502), _mock_response(200)]
        res = retrying_post("https://example.com/token", data={"grant_type": "refresh_token"})
        self.assertEqual(res.status_code, 200)
        self.assertEqual(mock_post.call_count, 2)


if __name__ == "__main__":
    unittest.main()
