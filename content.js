// Enhanced regex to require at least one digit either before or after the symbol
// This prevents matching just the currency symbol
const priceRegex = /((?:[\$€£¥₹₽₩₪₫]|USD|EUR|GBP|JPY|INR|RUB|KRW|ILS|VND)\s*-?\s*\d[\d\.,\s\u00A0]*)|(\d[\d\.,\s\u00A0]*\s*(?:[\$€£¥₹₽₩₪₫]|USD|EUR|GBP|JPY|INR|RUB|KRW|ILS|VND))/gi;

const scratchSymbol = '██████';

function redact(node) {
    if (!node) return;

    if (node.nodeType === Node.ELEMENT_NODE) {
        const tag = node.tagName.toUpperCase();
        if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'CANVAS', 'SVG'].includes(tag)) return;

        // Container check for fragmented/split prices (like odometers)
        const text = node.innerText || node.textContent;
        // Odometer displays can be long due to many hidden digits (0-9 for each column)
        if (text && text.length < 1000) {
            const cleaned = text.replace(/\s+/g, '');
            const matches = cleaned.match(priceRegex);

            if (matches) {
                // Heuristic: Check if the container is primarily dedicated to the price
                // We check if the matching part covers most of the meaningful content
                // Fix: Using alternation group \b(USD|EUR|...)\b instead of character class [USD|EUR|...]
                const nonPriceRegex = /[0-9\.,\$€£¥₹₽₩₪₫]|\b(USD|EUR|GBP|JPY|INR|RUB|KRW|ILS|VND)\b/gi;
                const alphaChars = cleaned.replace(nonPriceRegex, '').length;

                // Check for odometer characteristics: many children, high child-to-text ratio,
                // or a long sequence of digits (often 0-9 for multiple columns).
                const hasManyChildren = node.childNodes.length > 5;
                const isPricePrimary = alphaChars < 15 || alphaChars < cleaned.length * 0.2;
                const hasDigitSequence = /0123456789/.test(cleaned);

                if (isPricePrimary || (hasManyChildren && hasDigitSequence)) {
                    node.textContent = scratchSymbol;
                    return;
                }
            }
        }
    }

    if (node.nodeType === Node.TEXT_NODE) {
        const text = node.nodeValue;
        if (priceRegex.test(text)) {
            const newText = text.replace(priceRegex, scratchSymbol);
            if (newText !== text) {
                node.nodeValue = newText;
            }
        }
    } else {
        Array.from(node.childNodes).forEach(child => redact(child));
    }
}

// Initial redaction
redact(document.body);

// Observe for changes
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
            redact(node);
        });

        // Also handle cases where text content changes but nodes aren't added
        if (mutation.type === 'characterData') {
            redact(mutation.target);
        }
    });
});

observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
});

