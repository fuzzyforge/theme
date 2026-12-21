# FuzzyForge Theme (`theme.fuzzyforge.org`)

Shared dark-first design tokens and **Yupiik Minisite** documentation skin for all **[FuzzyForge](https://fuzzyforge.org/)** projects, served via Cloudflare CDN at **[https://theme.fuzzyforge.org/](https://theme.fuzzyforge.org/)**.

## Assets

| File | URL | Purpose |
| --- | --- | --- |
| `tokens.css` | `https://theme.fuzzyforge.org/tokens.css` | CSS custom properties & cosmic eclipse backdrop for React/Vite PWAs |
| `minisite.css` | `https://theme.fuzzyforge.org/minisite.css` | Dark-first skin for `yupiik-tools-maven-plugin` documentation sites |
| `minisite-lang-switch.js` | `https://theme.fuzzyforge.org/minisite-lang-switch.js` | EN ↔ FR toggle + dark mode default for Yupiik Minisite |
| `logo.svg` / `logo.png` | `https://theme.fuzzyforge.org/logo.png` | Official FuzzyForge emblem (SVG + 128×128 PNG for email signatures & non-SVG consumers) |

## Usage in a Yupiik Minisite (`*-doc/pom.xml`)

```xml
<customHead><![CDATA[<link rel="stylesheet" href="https://theme.fuzzyforge.org/minisite.css">]]></customHead>
<customScripts><![CDATA[<script src="https://theme.fuzzyforge.org/minisite-lang-switch.js"></script>]]></customScripts>
```

## Deployment (Cloudflare)

Connect `fuzzyforge/theme` to Cloudflare Workers/Pages (build command empty, output directory `.`) and attach the custom domain **`theme.fuzzyforge.org`**.

## License

Apache License 2.0 — see [LICENSE](LICENSE).
