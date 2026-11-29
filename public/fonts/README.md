# Luxury Brand Font Assets Directory

This directory hosts the official brand typography: **Roaming - Elegant Luxury Serif Font**.

### Roaming Font Files (Primary Brand Font):
- `public/fonts/Roaming.woff2` (Recommended modern webfont)
- `public/fonts/Roaming.woff`
- `public/fonts/Roaming.otf` (OpenType font)
- `public/fonts/Roaming.ttf` (TrueType font)
- `public/fonts/Roaming-Medium.woff2` / `Roaming-Medium.otf`
- `public/fonts/Roaming-Bold.woff2` / `Roaming-Bold.otf`
- `public/fonts/Roaming-Italic.woff2` / `Roaming-Italic.otf`

### Typography Loading Strategy:
The application is configured in `src/index.css` with `@font-face` rules to automatically load:
1. **Local system fonts**: `local('Roaming')`, `local('Roaming Regular')`, `local('Roaming-Display')`, `local('Roaming-Serif')`, etc. (instant 0ms render when installed on the device).
2. **Webfont files**: Loaded from this `/fonts/` directory when provided.
3. **High-contrast luxury editorial fallbacks**: Seamlessly falls back to `Bodoni Moda`, `Playfair Display`, and `Cormorant Garamond` with matching cap-heights and ascenders.

