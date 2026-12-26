# JP Noshi Guide (`jp-noshi-guide`)

[Live Site](https://peterkuo.github.io/jp-noshi-guide/) · [Public Directory](https://peterkuo.github.io/webApps/)

Quick offline lookup for Japanese wedding & funeral cash etiquette (**ご祝儀 / 香典**), mizuhiki knot type, envelope inscription (**表書き**), bill folding rules, and a full-screen traditional **Daiji Kanji** (`壱・弐・参・伍・拾・阡・萬`) vertical writing guide to copy by hand.

> **Region Scope (`JP` · Category A)**: Designed specifically for Japanese ceremonial etiquette in Japan (`data-region="JP"`). In-app UI supports Japanese (`ja`) and English (`en`), with other browser languages safely falling back to English (`en`).

## Features

- **4 Core Ceremonies**: Wedding (`結婚`), General Celebration / Recovery (`一般祝・快気祝`), Wake / Funeral (`通夜・葬儀`), and Memorial (`法要`).
- **Sect & Relationship Presets**: Instant recommended JPY amounts and correct inscriptions (e.g., `寿`, `御祝`, `快気祝`, `御霊前`, `御仏前` for Jodo Shinshu / 49th day, `御玉串料` for Shinto, `御花料` for Christian).
- **Vector Mizuhiki & Folding Guide**: Clear line-art diagrams of fixed knots (`結び切り`) and bow knots (`蝶結び`), ink color (`濃墨` vs `薄墨`), bill orientation, envelope flap fold order, and fukusa wrap color/direction.
- **Full-Screen Vertical Writing Guide**: Grid-assisted (`マス目`) vertical calligraphy templates for Outer Front (`外袋`), Inner Front (`中袋・表`), and Inner Back (`中袋・裏`).
- **100% Local & Offline**: Zero external runtime dependencies, zero uploads, single-file `offline.html` download (`Ctrl+S` / `⌘S`).

## Disclaimer

Etiquette amounts and formatting are general cultural reference guidelines for Japan (JP) and may vary by region, family, or sect. This tool does not provide formal legal or tax advice.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/jp-noshi-guide/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root.

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
