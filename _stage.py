import subprocess

result = subprocess.run(
    ["git", "diff", "--name-only", "--", "\u6570\u5b57\u751f\u547d/"],
    capture_output=True,
    text=True,
)
files = result.stdout.strip().split("\n")
for f in files:
    if f:
        print(f"Staging: {f}")
        subprocess.run(["git", "add", "--", f])
