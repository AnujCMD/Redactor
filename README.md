# Price Redactor Extension

A browser extension that automatically redacts pricing information on any website to make it non-searchable and visually hidden.

## Why I created this?
I was streaming and showing some product to my friend on discord and her decision were very much influenced by price. So why not redact it? 

## Features

- **Automated Redaction**: Automatically detects and redacts prices using a comprehensive currency regex.
- **Split Price Handling**: Handles prices split across multiple HTML elements (e.g., `<span>$</span><span>10.00</span>`).
- **Scratch Effect**: Replaces prices with a solid scratch symbol (`██████`) instead of standard text.
- **Dynamic Content Support**: Uses `MutationObserver` to redact prices in content loaded dynamically (infinite scroll, popups, etc.).

## Installation

1. Open Chrome or any Chromium-based browser (Edge, Brave, etc.).
2. Navigate to `chrome://extensions`.
3. Enable **Developer mode** using the toggle in the top right corner.
4. Click the **Load unpacked** button.
5. Select the `PriceRedactor` folder from your local machine.

## How to Test

1. Open the included `test.html` file in your browser.
2. Verify that all prices (including split and complex ones) are replaced with `██████`.
3. Try searching for prices using `Ctrl+F` (or `Cmd+F`)—they should no longer be findable.

## Project Structure

- `manifest.json`: Extension configuration (Manifest V3).
- `content.js`: The core logic that scans and modifies the DOM.
- `test.html`: A sample page with various pricing scenarios for verification.
