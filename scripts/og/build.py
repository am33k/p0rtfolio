# Renders public/og.png (social preview) from scripts/og/og.html. Run from repo root: python3 scripts/og/build.py
import asyncio, pathlib
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1200, "height": 630})
        await pg.goto(pathlib.Path("scripts/og/og.html").resolve().as_uri())
        await pg.evaluate("document.fonts.ready")
        await pg.screenshot(path="public/og.png")
        await b.close()
asyncio.run(main())
