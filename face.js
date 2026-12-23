---
---
// images/face に置いた写真を顔写真にする（公開するときにJekyllが下の行を書き換える）
{%- assign face = "" -%}
{%- for f in site.static_files -%}
{%- assign ext = f.extname | downcase -%}
{%- if f.path contains "/images/face/" -%}
{%- if ext == ".jpg" or ext == ".jpeg" or ext == ".png" or ext == ".webp" -%}{%- assign face = f.path -%}{%- endif -%}
{%- endif -%}
{%- endfor %}
window.FACE_PHOTO = {{ face | remove_first: "/" | jsonify }};
