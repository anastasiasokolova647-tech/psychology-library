"""Run the repository's preservation, source, search and integration checks."""
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
checks = sorted(p for p in (root / 'tests').iterdir() if p.suffix in ('.py', '.cjs'))
failed = []
for path in checks:
    command = [sys.executable if path.suffix == '.py' else 'node', str(path)]
    result = subprocess.run(command, cwd=root, text=True, capture_output=True)
    print(('PASS' if result.returncode == 0 else 'FAIL') + ': ' + path.name, flush=True)
    if result.returncode:
        failed.append(path.name)
        print(result.stdout + result.stderr, flush=True)
print(f'{len(checks) - len(failed)}/{len(checks)} checks passed.', flush=True)
sys.exit(bool(failed))
