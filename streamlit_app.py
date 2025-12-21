import glob
import os

import streamlit as st
from streamlit.components.v1 import html


def load_assets(dist_dir):
    css_files = sorted(glob.glob(os.path.join(dist_dir, "assets", "*.css")))
    js_files = sorted(glob.glob(os.path.join(dist_dir, "assets", "*.js")))

    if not css_files or not js_files:
        return None, None

    with open(css_files[0], "r", encoding="utf-8") as f:
        css = f.read()
    with open(js_files[0], "r", encoding="utf-8") as f:
        js = f.read()

    return css, js


def main():
    st.set_page_config(page_title="Decision Intelligence Agent", layout="wide")

    dist_dir = os.path.join(os.path.dirname(__file__), "dist")
    if not os.path.isdir(dist_dir):
        st.error("Missing dist/ build. Run `npm run build` and commit dist/ to deploy.")
        return

    css, js = load_assets(dist_dir)
    if not css or not js:
        st.error("Missing dist/assets build. Run `npm run build` and commit dist/ to deploy.")
        return

    app_html = f"""
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Decision Intelligence Agent</title>
    <style>{css}</style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module">{js}</script>
  </body>
</html>
"""

    html(app_html, height=900, scrolling=True)


if __name__ == "__main__":
    main()
