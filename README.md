# Rainy Days (JavaScript 1)

![Screenshot of Rainy days JS home page](js1_index.png)

A dynamic jacket store that loads products from an API and lets visitors filter jackets, add to cart and check out, built with vanilla JavaScript.

**Live demo:** (https://siri-annnoroff.github.io/JavaScript-1-Course-Assignment/)

## Description

This project is a JavaScript version based on the pure HTML/CSS project Rainy Days. The code was re-written for this project. No product data is hard-coded, everything is fetched from the Noroff Rainy Days API and rendered with JavaScript.

- Home page lists all jackets and can be filtered by "All", "Womens", "Mens" or "Sale"
- Separate category pages for womens and mens jackets
- Product page that reads kacket id from the URL and shows details, sizes and price with original price crossed over for items on sale
- Shopping cart with item counter saved in localStorage to survive page reloads
- Checkout page with price list, total sum, a remove button and clear cart button
- Confirmation page after placing order
- Loading message while data is fetched, and error message if API call fails
- Toast messages when items are added, removed or cart is cleared
- Privacy policy and terms and conditions pages

### Improvements made for Portfolio 1

- Added aria-label to cart icon
- Checkout uses discounted prices where applicable
- Clear cart button clears only cart
- Clear cart button shows "Your cart is empty"

## Built with

- HTML
- CSS
- JavaScript (vanilla)
- Noroff Rainy Days API (https://v2.api.noroff.dev/rainy-days)
- Font Awesome icons (https://fontawesome.com/)

## Getting started

### Installing

There is nothing to install.

1. Clone the repo:

```bash
git clone https://github.com/Siri-AnnNoroff/JavaScript-1-Course-Assignment.git
```

2. Open projcet folder:

```bash
cd JavaScript-1-Course-Assignment
```

### Running

Open index.html in your browser, or use Live Server extension in VS Code and choose "Open with Live Server".

## Contributing

This is a student project, and feedback is welcome. If you spot a bug, or have a suggestion, open an issue or a pull request so I can review the change.

## Contact

[My LinkedIn page] (https://www.linkedin.com/in/siri-ann-d%C3%B8nnestad-712a013ab/)
[My GitHub profile] (https://github.com/Siri-AnnNoroff)

## License

This project was made for educational purposes as a part of a Noroff course and has no license.

## Acknowledgements

- Product data and images are provided by the Noroff API
- Privacy policy and terms and conditions text was drafted with AI as placeholder content. See (AI_LOG.md) for details.
- Thank you to my teachers and classmates at Noroff for feedback.
