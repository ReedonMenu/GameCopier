#!/usr/bin/env python3
"""Local Roblox game backup copier protected by a custom API key.

This tool is intentionally for copying Roblox place files you already own and have
exported locally (.rbxl or .rbxlx).
"""

from __future__ import annotations

import argparse
import hashlib
import secrets
import shutil
import sys
from datetime import datetime, timezone
from pathlib import Path

DEFAULT_KEY_FILE = Path('.gamecopier_api_key')


def generate_api_key(prefix: str = 'GC') -> str:
    return f"{prefix}-{secrets.token_urlsafe(32)}"


def hash_key(raw_key: str) -> str:
    return hashlib.sha256(raw_key.encode('utf-8')).hexdigest()


def save_key(raw_key: str, key_file: Path = DEFAULT_KEY_FILE) -> None:
    key_file.write_text(hash_key(raw_key), encoding='utf-8')


def load_key_hash(key_file: Path = DEFAULT_KEY_FILE) -> str:
    if not key_file.exists():
        raise FileNotFoundError(
            f"API key file '{key_file}' was not found. Run init-key first."
        )
    return key_file.read_text(encoding='utf-8').strip()


def validate_api_key(raw_key: str, key_file: Path = DEFAULT_KEY_FILE) -> bool:
    return hash_key(raw_key) == load_key_hash(key_file)


def copy_game_file(source: Path, destination_dir: Path) -> Path:
    if source.suffix.lower() not in {'.rbxl', '.rbxlx'}:
        raise ValueError('Source must be a .rbxl or .rbxlx file.')
    if not source.exists():
        raise FileNotFoundError(f"Source file '{source}' does not exist.")

    destination_dir.mkdir(parents=True, exist_ok=True)
    timestamp = datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')
    destination_file = destination_dir / f"{source.stem}-backup-{timestamp}{source.suffix}"
    shutil.copy2(source, destination_file)
    return destination_file


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description='Copy your own exported Roblox game file with API-key protection.'
    )
    subparsers = parser.add_subparsers(dest='command', required=True)

    subparsers.add_parser('init-key', help='Generate and save a new API key.')

    copy_parser = subparsers.add_parser('copy', help='Copy a local .rbxl/.rbxlx file.')
    copy_parser.add_argument('--api-key', required=True, help='Your custom GameCopier API key.')
    copy_parser.add_argument('--source', required=True, help='Path to your source .rbxl/.rbxlx file.')
    copy_parser.add_argument('--out-dir', default='backups', help='Backup destination directory.')

    return parser.parse_args()


def main() -> int:
    args = parse_args()

    if args.command == 'init-key':
        key = generate_api_key()
        save_key(key)
        print('Generated new GameCopier API key (save this now, it is not stored in plaintext):')
        print(key)
        return 0

    if args.command == 'copy':
        if not validate_api_key(args.api_key):
            print('Invalid API key.', file=sys.stderr)
            return 1

        copied_to = copy_game_file(Path(args.source), Path(args.out_dir))
        print(f'Backup created: {copied_to}')
        return 0

    return 1


if __name__ == '__main__':
    raise SystemExit(main())
