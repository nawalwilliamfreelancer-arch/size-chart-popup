# Shopify Size Chart

A size chart popup for product pages. The chart lives in a metaobject, so you make one chart (e.g. "Women's tops") and assign it to many products instead of pasting a table into every description.

## Setup

### 1. Create the metaobject definition

Settings → Custom data → Metaobjects → Add definition

- Name: `Size chart`, type: `size_chart`
- Fields:
  - `title`: single line text
  - `unit_note`: single line text (e.g. "All measurements in cm")
  - `rows`: multi-line text, one row per line, cells separated by `|`

  ```
  Size | Chest | Waist | Length
  S    | 86    | 70    | 64
  M    | 92    | 76    | 66
  L    | 98    | 82    | 68
  ```

  - `image`: file (optional, a how-to-measure drawing)

### 2. Add a product metafield

Settings → Custom data → Products → Add definition

- Namespace and key: `custom.size_chart`
- Type: Metaobject → Size chart

### 3. Install the theme files

Copy `snippets/size-chart.liquid`, `assets/size-chart.css` and `assets/size-chart.js` into your theme. Then either:

- add `blocks/size-chart-button.liquid` as an app-style block (themes that support theme blocks), or
- render it yourself next to the variant picker:

  ```liquid
  {% render 'size-chart', product: product %}
  ```

Nothing shows on products that don't have a chart assigned.

## Why `|` and not a table field

Shopify doesn't have a table field type. A pipe-separated text field is easy for the store team to edit and still works if you paste from a spreadsheet (tabs are converted to pipes too).

## License

MIT
