const priceRegex = /((?:[\$€£¥₹₽₩₪₫]|USD|EUR|GBP|JPY|INR|RUB|KRW|ILS|VND)\s*-?\s*\d+(?:[\.,]\d{1,2})?)|(\d+(?:[\.,]\d{1,2})?\s*(?:[\$€£¥₹₽₩₪₫]|USD|EUR|GBP|JPY|INR|RUB|KRW|ILS|VND))/gi;

const testCases = [
    { input: "Price is $10.00", expected: true },
    { input: "Cost: 20 EUR", expected: true },
    { input: "Cheap: £5", expected: true },
    { input: "Phone: 555-1234", expected: false },
    { input: "ID: 12345", expected: false },
    { input: "Discount - $5.00", expected: true },
    { input: "Total: 1,234.56 USD", expected: true },
    { input: "Date: 2026-02-20", expected: false },
    { input: "Version 1.0", expected: false },
];

console.log("Running Regex Tests...");
let passed = 0;
testCases.forEach((tc, index) => {
    const matched = tc.input.match(priceRegex);
    const result = !!matched === tc.expected;
    if (result) {
        passed++;
        console.log(`Test ${index + 1} PASSED: "${tc.input}" -> ${matched ? matched[0] : 'No match'}`);
    } else {
        console.error(`Test ${index + 1} FAILED: "${tc.input}" -> Expected ${tc.expected}, got ${!!matched}`);
    }
});

console.log(`\n${passed}/${testCases.length} tests passed.`);

if (passed === testCases.length) {
    const replacementTest = "The price is $10.99 and 50 EUR.";
    const redacted = replacementTest.replace(priceRegex, '[REDACTED]');
    console.log(`\nReplacement Test: "${replacementTest}" -> "${redacted}"`);
}
