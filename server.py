#!/usr/bin/env python3

import argparse
import functools
import http.server
import os
import signal
import socket
import subprocess
import sys
import time
from pathlib import Path


PROJECT_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = PROJECT_DIR / "public"


def port_number(value: str) -> int:
    port = int(value)
    if not 1 <= port <= 65535:
        raise argparse.ArgumentTypeError("port must be between 1 and 65535")
    return port


class LanAddress:
    @staticmethod
    def get_ip() -> str:
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as probe:
                probe.connect(("8.8.8.8", 80))
                return probe.getsockname()[0]
        except OSError:
            try:
                return socket.gethostbyname(socket.gethostname())
            except OSError:
                return "127.0.0.1"


class ServerProcessManager:
    def __init__(self, port: int) -> None:
        self.port = port
        self.pid_file = PROJECT_DIR / f".matching_cards_server_{port}.pid"

    def write_pid(self) -> None:
        self.pid_file.write_text(f"{os.getpid()}\n", encoding="ascii")

    def remove_pid(self) -> None:
        try:
            self.pid_file.unlink()
        except FileNotFoundError:
            pass

    def stop(self) -> None:
        pid = self._read_pid()
        command = self._process_command(pid)

        if "server.py" not in command or f"--port {self.port}" not in command:
            raise RuntimeError(
                f"PID {pid} does not belong to this matching-card server"
            )

        try:
            os.kill(pid, signal.SIGTERM)
        except ProcessLookupError as error:
            self.remove_pid()
            raise RuntimeError(f"Server process {pid} is no longer running") from error

        deadline = time.monotonic() + 5
        while time.monotonic() < deadline:
            if not self._process_is_running(pid):
                self.remove_pid()
                return
            time.sleep(0.1)

        raise RuntimeError(f"Server process {pid} did not stop within 5 seconds")

    def _read_pid(self) -> int:
        try:
            pid = int(self.pid_file.read_text(encoding="ascii").strip())
        except FileNotFoundError as error:
            raise RuntimeError(
                f"No server PID file found for port {self.port}"
            ) from error
        except ValueError as error:
            raise RuntimeError(f"Invalid PID file: {self.pid_file}") from error

        if pid <= 0:
            raise RuntimeError(f"Invalid PID in {self.pid_file}: {pid}")
        return pid

    @staticmethod
    def _process_command(pid: int) -> str:
        result = subprocess.run(
            ["ps", "-p", str(pid), "-o", "command="],
            check=False,
            capture_output=True,
            text=True,
        )
        if result.returncode != 0:
            raise RuntimeError(f"Could not inspect server process {pid}")
        return result.stdout.strip()

    @staticmethod
    def _process_is_running(pid: int) -> bool:
        try:
            os.kill(pid, 0)
        except ProcessLookupError:
            return False
        except PermissionError:
            return True
        return True


class MatchingCardsServer:
    def __init__(self, port: int) -> None:
        self.port = port
        self.process_manager = ServerProcessManager(port)
        self.http_server: http.server.ThreadingHTTPServer | None = None

    def start(self) -> None:
        handler = functools.partial(
            http.server.SimpleHTTPRequestHandler,
            directory=str(PUBLIC_DIR),
        )
        self.http_server = http.server.ThreadingHTTPServer(
            ("0.0.0.0", self.port),
            handler,
        )
        self.process_manager.write_pid()
        self._install_signal_handlers()
        self._print_addresses()

        try:
            self.http_server.serve_forever()
        except KeyboardInterrupt:
            print("\nStopping server.")
        finally:
            self.stop()

    def stop(self) -> None:
        if self.http_server is not None:
            self.http_server.server_close()
            self.http_server = None
        self.process_manager.remove_pid()

    @staticmethod
    def _handle_stop_signal(_signum: int, _frame: object) -> None:
        raise KeyboardInterrupt

    def _install_signal_handlers(self) -> None:
        signal.signal(signal.SIGINT, self._handle_stop_signal)
        signal.signal(signal.SIGTERM, self._handle_stop_signal)

    def _print_addresses(self) -> None:
        lan_ip = LanAddress.get_ip()
        print("Game server running at:")
        print(f"  On this laptop: http://localhost:{self.port}")
        print(f"  On your iPad:   http://{lan_ip}:{self.port}")
        print("Press Ctrl+C or run the --stop command to stop.")


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Serve the matching card game.")
    parser.add_argument("--port", type=port_number, default=3000)
    parser.add_argument(
        "--stop",
        action="store_true",
        help="stop the matching-card server running on the selected port",
    )
    return parser


def main() -> int:
    args = build_parser().parse_args()

    if args.stop:
        try:
            ServerProcessManager(args.port).stop()
        except RuntimeError as error:
            print(f"Unable to stop server: {error}", file=sys.stderr)
            return 1
        print(f"Stopped matching-card server on port {args.port}.")
        return 0

    try:
        MatchingCardsServer(args.port).start()
    except OSError as error:
        print(f"Unable to start server: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
