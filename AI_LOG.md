AI Usage Log

Anthropic (2026) Claude response to prompt requesting Harvard-style references for four web sources, 13 September. Available at: https://claude.ai/

Entry: Privacy Policy Content

Date: 2026-09-07 Tool used: Claude (Anthropic), Claude Sonnet 5, via claude.ai Category of use (per brief's AI Policy): "Generating placeholder text or content for optional pages like 'Terms and Conditions'" — an allowed use.

What I asked

I asked Claude to draft a full privacy policy for my e-commerce project.

What Claude provided

A complete privacy policy covering information collected, use of localStorage for basket persistence, no use of tracking cookies, third-party data (the Rainy Days API), user rights, and a content-disclosure section noting the text was AI-generated.

How I used it / what I changed myself

Read through the draft, no changes.

Citation

Anthropic (2026) Claude (Sonnet 5) response to "please draft a full privacy policy for my e-commerce project" [Large language model]. Available at: https://claude.ai (Accessed: 7 September 2026).

Entry: Terms and Conditions Content

Date: 2026-09-07 Tool used: Claude (Anthropic), Claude Sonnet 5, via claude.ai Category of use (per brief's AI Policy): "Generating placeholder text or content for optional pages like 'Terms and Conditions'" — an allowed use.

What I asked

I asked Claude to draft full terms and conditions for my e-commerce project.

What Claude provided

Full terms and conditions covering site use, simulated orders/checkout, basket data storage, intellectual property, limitation of liability, changes to terms, contact information, and a content-disclosure section noting the text was AI-generated.

How I used it / what I changed myself

Read through the draft, no changes.

Citation

Anthropic (2026) Claude (Sonnet 5) response to "please draft full terms and conditions for my e-commerce project" [Large language model]. Available at: https://claude.ai (Accessed: 7 September 2026).

Entry: URLSearchParams Explanation

Date: 2026-09-07 Tool used: Claude (Anthropic), Claude Sonnet 5, via claude.ai Category of use (per brief's AI Policy): "Explaining complex JavaScript concepts (e.g., closures, promises)" — an allowed use.

What I asked

I asked Claude to explain new URLSearchParams().

What Claude provided

An explanation of how URLSearchParams parses the query string portion of a URL (e.g. ?id=123) into a usable object, and how .get("id") retrieves a specific parameter value.

How I used it / what I changed myself

Used in product.js to read the product id from the URL.

Citation

Anthropic (2026) Claude (Sonnet 5) response to "can you explain new URLSearchParams() for me?" [Large language model]. Available at: https://claude.ai (Accessed: 7 September 2026).

Entry: Code Review & Debugging Assistance

Date: 2026-09-12 Tool used: Claude (Anthropic), Claude Sonnet 5, via claude.ai Category of use (per brief's AI Policy): Debugging assistance by describing errors / explaining complex JavaScript concepts — both listed as allowed uses.

What I asked

I shared my project files (index.html, category.js, cart.js, checkout.js, product.js, index.js, styles.css, mens.html, womens.html, and the assignment brief) and asked Claude to check my implementation against the brief's requirements and flag anything that wasn't working correctly or didn't meet the spec.

What Claude provided
A review of the project against the brief's 13 core requirements, confirming which were met (dynamic API fetching, no hardcoded data, loading spinners, cart persistence via localStorage, product filtering, category pages, Terms/Privacy pages, async/await usage).
Identification of four bugs, described in plain language:
A broken "Privacy" link in terms/index.html (pointed to itself instead of ../privacy/index.html).
checkout.js calculated cart totals using product.price even for items on sale, instead of product.discountedPrice.
cart.js's removeFromCart() function directly referenced DOM elements and functions (checkoutSection, displayCheckout(), displayCost()) that are actually defined in checkout.js, creating a fragile dependency between two files that should be independent.
The "Clear cart" button called localStorage.clear(), wiping all localStorage keys rather than just the cart data.
Suggested code changes to fix each issue, including introducing a cartUpdated custom event so cart.js can notify other pages of cart changes without directly calling their functions, and a getUnitPrice() helper in checkout.js to correctly account for sale pricing.
Minor style notes (missing "use strict" in product.js, dead code, redundant function calls).
How I used it / what I changed myself

-Reviewed, fixed and understood the sale-price bug fix in calculateCost()/displayCost()
-Reviewed and understood the cartUpdated custom event pattern and why it decouples cart.js from checkout.js
-Fixed the Terms page privacy link
-Changed localStorage.clear() to localStorage.removeItem()
-Tested cart add/remove/clear across Home, Product, and Checkout pages after applying changes

Note on AI Policy compliance

This assistance falls under the brief's allowed category of "debugging assistance by describing errors" — Claude did not write the original core application logic (fetching, state management, or rendering), it reviewed my existing implementation and explained specific bugs and fixes. Per the brief's restrictions, I did not copy-paste any suggested code without reading, understanding, and testing it myself.
