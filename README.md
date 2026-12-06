# Zoya Naeem Collections (ZNC)

A responsive, static fashion storefront built with HTML5, CSS3 and vanilla JavaScript.

## Run locally
Open `index.html` in a browser. For local development, you can also run:
`python -m http.server 8000`

## Deploy
- **Netlify:** drag the `znc-fashion-store` folder into Netlify Drop, or connect its Git repository.
- **Vercel:** import the folder/repository as a project and use the default static deployment settings. No build command is required; the output/root directory is the project root.

## Included functionality
- 40 curated sample product listings, search, category filter and price sorting
- Wishlist and shopping bag with quantity controls, persisted in browser localStorage
- Checkout enquiry summary and contact form using the visitor's email application (`mailto:`)
- Responsive desktop, tablet and mobile layouts

## Important production notes
- Product photography is illustrative, loaded from Unsplash URLs; replace with owned/licensed product photos before commercial launch.
- Product names, descriptions and prices are sample catalogue content. Confirm stock, sizing, shipping, taxes and final prices before publishing.
- Checkout is an enquiry workflow, **not** a payment gateway. To accept payments, connect a trusted payment provider and implement secure server-side order handling. Do not collect card details in this static site.
- Google Fonts and image URLs require an internet connection.
