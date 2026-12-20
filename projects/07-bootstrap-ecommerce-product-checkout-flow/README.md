# Northline Audio | Product and Checkout Flow

A single-page storefront demo for the fictional Northline Audio brand. It demonstrates a product image gallery, configurable bundle, shopping bag, checkout form, and responsive Bootstrap layout in React.

This is a frontend learning project. It does not send orders to a server, take payments, or provide a real store. Use fictional information in the checkout form.

## Features

- Browse four locally stored product photographs and select the main gallery image.
- Choose a product bundle and quantity, then see the current price.
- Add a selection to the bag and receive a Bootstrap Toast confirmation.
- Change quantities or remove items in the Bootstrap Offcanvas bag.
- Keep the bag in browser `localStorage` between refreshes.
- Review an order summary and submit fictional delivery details using browser validation.
- See a local demo confirmation number. No order or payment is sent anywhere.
- Use the responsive navigation and creator link in the footer.

## Technology

- React 19 and Vite
- Bootstrap 5 and Bootstrap Icons
- Bootstrap Offcanvas, Toast, Collapse, grid, cards, forms, and utility classes
- Browser `localStorage` for the sample cart
- Native browser form validation

The UI uses Bootstrap classes. There is no custom stylesheet in the app entry point.

## Local product images

Product photographs are kept in the repository so they remain available in local development and deployments:

```text
public/
└── products/
    ├── northline-headphones-front.webp
    ├── northline-headphones-detail.webp
    ├── northline-headphones-lifestyle.webp
    └── northline-headphones-accessories.webp
```

These are generated sample product images for the fictional Studio One Wireless Headphones.

## Run locally

Use Node.js and npm, then run these commands from this project directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To make a production build or run the linter:

```bash
npm run build
npm run lint
```

## Screenshots

Screenshots captured from the running app show the product gallery, bag, checkout flow, and responsive layout.

### Product and image gallery

![Product page with local product images, selectable gallery thumbnails, and product options](docs/screenshots/product.png)

### Product benefits

![Responsive product highlights for shipping, returns, warranty, and product details](docs/screenshots/highlights.png)

### Shopping bag

![Shopping bag Offcanvas with a selected product and checkout action](docs/screenshots/cart.png)

### Checkout form

![Demo checkout form with delivery fields and an order summary](docs/screenshots/checkout.png)

### Footer

![Store footer with support details, navigation, copyright, and creator profile link](docs/screenshots/footer.png)

### Mobile navigation

![Responsive mobile storefront with the navigation menu expanded](docs/screenshots/mobile.png)

## Demo limitations

The product, review count, inventory, support details, and checkout are sample content. Prices and totals are illustrative. There is no inventory service, tax or delivery calculation, account system, payment provider, or order backend. Do not enter real personal or payment information.

## Author

Built by [Ashish Ranjan](https://ashishranjan.net).

## Source and deployment

- **Source:** [View this project on GitHub](https://github.com/a2rp/bootstrap-projects/tree/main/projects/07-bootstrap-ecommerce-product-checkout-flow)
- **Production:** [Open Northline Audio](https://07-bootstrap-ecommerce-product-chec.vercel.app/)
