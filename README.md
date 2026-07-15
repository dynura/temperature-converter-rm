# Temperature Converter Client
This repository contains my completed solution to the [Temperature Converter](https://roadmap.sh/projects/temperature-converter) challenge on roadmap.sh. The application provides a minimalist, high-contrast monochrome terminal dashboard designed to convert temperatures seamlessly between Celsius, Fahrenheit, and Kelvin.

## Project Details
The core objective of this challenge was to build an accurate real-time temperature conversion utility. This solution elevates the requirement by engineering a fully customized, keyboard-accessible select dropdown architecture from scratch, eliminating default native browser select styling to maintain a consistent visual experience in both Light and Dark modes.

## Architectural Highlight: Custom Accessible Dropdowns
Instead of relying on default HTML `<select>` elements which are notoriously difficult to style consistently across different operating systems and browsers, this application features a bespoke React dropdown component:
- **ARIA-Compliant Semantics:** Implements proper role-based attributes (`role="listbox"`, `role="option"`, `aria-haspopup`, and `aria-expanded`) to ensure full screen-reader compatibility.
- **Keyboard Navigation Engine:** Supports complete keyboard controls (`ArrowUp`, `ArrowDown`, `Enter`, `Space`, `Escape`, and `Tab` management) so power users can run conversions entirely without a mouse.
- **Click-Away Detection:** Dynamically listens to the document workspace to automatically collapse open dropdown drawers when clicking outside the component boundary.
- **Visual Boundaries:** Designed with perfect structural width alignment, matching the horizontal grid layout of the input fields.

## Requirements Met
- **Precise Conversion Engine:** Normalizes inputs into a Celsius baseline before translating them to the target metric, preventing calculation drift.
- **Precision Guardrails:** Integrates mathematical fraction-clamping (`.toFixed(2)`) to output clean, reader-friendly decimal results.
- **Dynamic Action Interlocking:** The "Convert" submission action remains locked until degrees, source, and target units are fully configured.
- **High-Contrast Typography:** The primary conversion action button is built with absolute dark/light text contrast variables to guarantee visibility across theme switches.
- **Minimalist Monochrome UI (Tailwind v4):** Features an ultra-clean design with seamless manual Dark and Light theme toggle transitions.

## File Structure
```text
temp-converter-rm/
├── src/
│   ├── App.jsx                # Custom dropdown components, formula engine & main board
│   ├── index.css              # Tailwind import directives & custom monochrome variables
│   └── main.jsx               # React client hydration entry point
├── postcss.config.js          # PostCSS utility compiler configs
├── package.json               # Package manifests and script pipelines
└── README.md                  # Comprehensive technical documentation
```

## Setup & Preview
To pull down the project and run the assessment platform locally:
- Clone the repository and enter the workspace root:
```bash
cd temperature-tracker-rm
```
- Install the required runtime package dependencies:
```bash
npm install
```
- Boot up the Vite build development server pipeline:
```bash
npm run dev
```
- Launch the platform in your browser window:
Navigate to http://localhost:5173/ to interact with the quiz app interface.