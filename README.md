# RG DEVS UI Kit v1.0

A reusable React + TypeScript interface foundation and visual playground for RG DEVS products.

## Included
- RG DEVS blue, green and dark-navy design language
- Dark and light theme toggle
- Responsive sidebar and mobile layout
- Buttons: primary, secondary, ghost and danger
- Text fields with labels, hints and focus states
- Status indicators
- Summary/stat cards
- Dashboard preview
- Lucide icons and reduced-motion support

## Run locally
Requires Node.js 20+.

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project structure
- `src/components.tsx` — reusable Button, Panel, Status, TextField and StatCard components
- `src/App.tsx` — interactive component showcase
- `src/styles.css` — design tokens, themes, responsive styles and component rules

## Integration
React web apps, PWAs and React-based Electron/Tauri apps can reuse these components. Kotlin/Jetpack Compose Android apps should use this kit as a design reference and implement native Compose equivalents rather than importing the web components.

## Important
This is a starter release, not a drop-in replacement for an application's existing UI. Integrate incrementally and test components in their target product. Authentication, authorization, payment processing, database access and business logic are intentionally not included.

Created for RG DEVS. The implementation is newly authored for this kit.
