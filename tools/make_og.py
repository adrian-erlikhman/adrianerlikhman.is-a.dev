# -*- coding: utf-8 -*-
"""Render og.png, the link-preview card for adrianerlikhman.is-a.dev.

Since 4 Dec 2026 it is the lunge on the name (tools/og-card.html): his name on its
measured type guides, with eight Marey-style exposures of a lunge whose floor is the
name's cap line and whose point lands on the end of the name. He asked for "A and D"
of four takes (_mock/og7) after turning down a refresh of the commit grid (live
3 Nov to 4 Dec; it and the cards before it are in git history).

Rendered at device scale 2 (2400x1260) so the hairlines stay sharp on phones; the
page is laid out at 1200x630. Chat apps show a still, so there is no animation.

Fonts: Latin Modern Roman comes from /fonts/ (the site's woff2). Latin Modern
Mono (the small labels) is lmmono10-regular.otf, copied from the Tectonic cache
(%LOCALAPPDATA%/TectonicProject/Tectonic/cache/bundles/data/<hash>/) into the
gitignored tools/fonts/. Needs Chrome (set CHROME to its path if it isn't the
default). Writes og.png at the repo root, or the path given:
    python tools/make_og.py [out.png]
"""
import functools
import http.server
import os
import subprocess
import sys
import tempfile
import threading

from PIL import Image

W, H = 1200, 630
SCALE = 2
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = os.environ.get(
    "CHROME", r"C:\Program Files\Google\Chrome\Application\chrome.exe")


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def serve():
    """Serve the repo on a free port: the card loads /fonts/ and the photos
    root-absolute, and Chrome won't load web fonts from file:// URLs."""
    srv = http.server.ThreadingHTTPServer(
        ("127.0.0.1", 0), functools.partial(Quiet, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def main(out):
    srv = serve()
    url = "http://127.0.0.1:%d/tools/og-card.html" % srv.server_address[1]
    with tempfile.TemporaryDirectory() as td:
        shot = os.path.join(td, "og.png")
        # the virtual-time budget lets the fonts and photos land before the shot
        subprocess.run([CHROME, "--headless=new", "--disable-gpu",
                        "--hide-scrollbars", "--force-device-scale-factor=%d" % SCALE,
                        "--window-size=%d,%d" % (W, H),
                        "--virtual-time-budget=10000",
                        "--user-data-dir=" + os.path.join(td, "profile"),
                        "--screenshot=" + shot, url],
                       check=True, capture_output=True, timeout=120)
        im = Image.open(shot).convert("RGB")
    srv.shutdown()
    if im.size != (W * SCALE, H * SCALE):
        raise SystemExit("screenshot is %dx%d, not %dx%d" % (*im.size, W * SCALE, H * SCALE))
    im.save(out, format="PNG", optimize=True)
    print("wrote %s  %dx%d  %d bytes" % (out, *im.size, os.path.getsize(out)))


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "og.png"))
