#!/usr/bin/env python3
"""Maakt public/og.jpg (1200x630, voor delen op sociale media) en public/apple-touch-icon.png (180x180) met Chrome/Playwright."""
import pathlib
from playwright.sync_api import sync_playwright

pub = pathlib.Path("public").resolve()
og = f"""<html><body style="margin:0;width:1200px;height:630px;position:relative;overflow:hidden;font-family:Inter,Helvetica,Arial,sans-serif">
<div style="position:absolute;inset:0;background:linear-gradient(rgba(4,34,40,.72),rgba(3,24,29,.9)),url('file://{pub}/bg.jpg') 68% center/cover"></div>
<div style="position:absolute;left:70px;top:64px;display:flex;align-items:center;gap:18px;color:#fff;font-weight:800;font-size:34px"><img src="file://{pub}/logo.svg" width="64" height="64" style="border-radius:16px">BPM Playlist</div>
<div style="position:absolute;left:70px;top:210px;color:#f2f9fa;font-size:112px;line-height:.98;font-weight:900;font-style:italic;letter-spacing:-4px;width:700px">Loop op het ritme.</div>
<div style="position:absolute;right:60px;top:190px;width:390px;background:#fff;border-radius:14px;box-shadow:0 20px 40px -20px #000;text-align:center;padding-bottom:22px">
<div style="background:#19b9d3;color:#0d2b33;font-weight:800;font-size:24px;padding:10px 0;border-radius:14px 14px 0 0">BPM</div>
<div style="color:#0d2b33;font-weight:900;font-style:italic;font-size:74px;letter-spacing:-3px;padding-top:18px;white-space:nowrap">150–160</div></div>
<div style="position:absolute;left:70px;bottom:60px;color:#c5d9de;font-size:32px">Songs by tempo · Nummers op tempo · Titres au tempo</div>
</body></html>"""
icon = f"""<html><body style="margin:0;width:180px;height:180px;background:#fff"><img src="file://{pub}/logo.svg" width="180" height="180"></body></html>"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--allow-file-access-from-files"])
    for html, size, out in [(og, (1200, 630), "og.jpg"), (icon, (180, 180), "apple-touch-icon.png")]:
        pg = b.new_page(viewport={"width": size[0], "height": size[1]})
        f = pathlib.Path(f"/tmp/{out}.html"); f.write_text(html)
        pg.goto(f"file://{f}"); pg.wait_for_timeout(400)
        pg.screenshot(path=str(pub / out), **({"type": "jpeg", "quality": 86} if out.endswith(".jpg") else {}))
        pg.close()
    b.close()
