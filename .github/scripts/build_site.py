"""Build the GitHub Pages artifact for Joe's Handyman.

The site uses root-relative links (/assets/..., /services/...), which is right
for https://joeshandyman.co.za. Until that domain is connected, GitHub serves
the site from https://<user>.github.io/<repo>/, so this script:

  * PREVIEW mode (no CNAME file in the repo): rewrites root-relative links to
    /<repo>/... and adds <meta name="robots" content="noindex"> so Google does
    not index the placeholder preview.
  * DOMAIN mode (a CNAME file exists): copies the site as-is (indexable).

Either way, only public site files are published (no README, brief, tooling).
"""
import os, re, shutil, sys

SRC = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
OUT = os.path.join(SRC, "_site")
REPO = os.environ.get("REPO_NAME", "").strip()
SKIP_DIRS = {".git", ".github", ".claude", "_site", "node_modules"}
SKIP_FILES = {".gitignore"}

shutil.rmtree(OUT, ignore_errors=True)
for dirpath, dirnames, filenames in os.walk(SRC):
    dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
    for name in filenames:
        if name in SKIP_FILES or name.lower().endswith(".md"):
            continue
        src = os.path.join(dirpath, name)
        dst = os.path.join(OUT, os.path.relpath(src, SRC))
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy2(src, dst)

open(os.path.join(OUT, ".nojekyll"), "w").close()

if os.path.exists(os.path.join(SRC, "CNAME")):
    print("DOMAIN mode: CNAME found, publishing site unchanged.")
    sys.exit(0)

if not REPO:
    sys.exit("REPO_NAME is required in preview mode")
base = "/" + REPO
print(f"PREVIEW mode: base path {base}/, noindex on.")


def rewrite(path, fn):
    with open(path, encoding="utf-8") as f:
        text = f.read()
    new = fn(text)
    with open(path, "w", encoding="utf-8") as f:
        f.write(new)


attr = re.compile(r'\b(href|src)="/(?!/)')
noindex = '<meta name="robots" content="noindex">'
for dirpath, _, filenames in os.walk(OUT):
    for name in filenames:
        p = os.path.join(dirpath, name)
        if name.endswith(".html"):
            def html(t):
                t = attr.sub(lambda m: f'{m.group(1)}="{base}/', t)
                return re.sub(r"(<meta charset[^>]*>)", r"\1\n" + noindex, t, count=1)
            rewrite(p, html)

rewrite(os.path.join(OUT, "site.webmanifest"), lambda t: t.replace('"/', f'"{base}/'))


def js(t):
    swaps = [
        ('a[href="/#quote"]', f'a[href="{base}/#quote"]'),
        ("location.pathname !== '/'", f"location.pathname !== '{base}/'"),
        ("location.pathname !== '/index.html'", f"location.pathname !== '{base}/index.html'"),
    ]
    for old, new in swaps:
        if old not in t:
            sys.exit(f"main.js changed; update build_site.py swap for: {old}")
        t = t.replace(old, new)
    return t


rewrite(os.path.join(OUT, "assets", "js", "main.js"), js)
print("Done.")
