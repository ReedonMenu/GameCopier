import tempfile
import unittest
from pathlib import Path

import roblox_game_copier as gc


class GameCopierTests(unittest.TestCase):
    def test_generate_and_validate_key(self):
        with tempfile.TemporaryDirectory() as tmp:
            key_file = Path(tmp) / '.key'
            key = gc.generate_api_key()
            gc.save_key(key, key_file)
            self.assertTrue(gc.validate_api_key(key, key_file))
            self.assertFalse(gc.validate_api_key('bad-key', key_file))

    def test_copy_game_file(self):
        with tempfile.TemporaryDirectory() as tmp:
            source = Path(tmp) / 'mygame.rbxl'
            source.write_text('dummy-content', encoding='utf-8')
            out_dir = Path(tmp) / 'backups'
            copied = gc.copy_game_file(source, out_dir)
            self.assertTrue(copied.exists())
            self.assertEqual(copied.suffix, '.rbxl')


if __name__ == '__main__':
    unittest.main()
