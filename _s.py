import subprocess, os
r = subprocess.run(['git', 'status', '--porcelain'], capture_output=True, text=True)
for line in r.stdout.strip().split('\n'):
    if not line.strip():
        continue
    path = line[3:].strip().strip('"')
    r2 = subprocess.run(['git', 'add', '--', path], capture_output=True, text=True)
    if r2.returncode == 0:
        print(f'Added: {path}')
    else:
        print(f'FAILED: {path} - {r2.stderr}')
