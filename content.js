// Enhanced regex to handle potential line breaks or spaces between symbol and number
const priceRegex = /((?:[\$€£¥₹₽₩₪₫]|USD|EUR|GBP|JPY|INR|RUB|KRW|ILS|VND)\s*-?\s*[\d\.,\s]+(?:[\.,]\d{1,2})?)|([\d\.,\s]+(?:[\.,]\d{1,2})?\s*(?:[\$€£¥₹₽₩₪₫]|USD|EUR|GBP|JPY|INR|RUB|KRW|ILS|VND))/gi;

// Clean up numeric strings for validation
const isNumericPrice = (str) => {
    const cleaned = str.replace(/[^\d\.,]/g, '');
    return /^\d+([\.,]\d{1,2})?$/.test(cleaned.replace(/,/g, ''));
};

const scratchSymbol = '██████';

function redact(node) {
    if (!node) return;

    // Skip certain tags
    if (node.nodeType === Node.ELEMENT_NODE) {
        const tag = node.tagName.toUpperCase();
        if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'CANVAS', 'SVG'].includes(tag)) return;

        // Check innerText of small container elements that might contain split price nodes
        // This handles cases like <span>₹</span><span>3,999</span>
        if (node.childNodes.length > 0 && node.childNodes.length < 10) {
            const text = node.innerText || node.textContent;
            // Only try to redact the container if the text is short (likely just a price)
            if (text && text.length < 30) {
                const matches = text.match(priceRegex);
                if (matches && matches.some(m => m.trim().length > 1)) {
                    // Replace all text content with redacted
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
        node.childNodes.forEach(child => redact(child));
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

