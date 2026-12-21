# CharmByAnkuu Website

A responsive handmade-gifts storefront made with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — page structure
- `style.css` — colours, layout and responsive styling
- `script.js` — product list, category filters, shopping cart and WhatsApp order messages

## Run it on your computer
1. Extract the ZIP folder.
2. Open the `charmbyankuu_website` folder.
3. Double-click `index.html` to open it in your browser.
4. For a smoother developer workflow, open the folder in Visual Studio Code and use the Live Server extension.

## Important: personalise before publishing
Open `script.js` and edit:
- `WHATSAPP_NUMBER`: replace `91XXXXXXXXXX` with your WhatsApp number, including country code, with digits only. Example format: `919876543210`.
- `INSTAGRAM_URL`: paste the full URL of your CharmByAnkuu Instagram profile.
- `products`: change sample names, prices, descriptions and emojis to match your real products.

The review cards currently contain sample placeholder wording. Replace them with genuine customer feedback only when you have permission to share it.

## Add your real product photos
The current cards use emoji artwork as temporary placeholders. To use your photos:
1. Create an `images` folder beside `index.html`.
2. Copy your product photos into it, for example `sunflower-keychain.jpg`.
3. In `script.js`, add an `image` field to the relevant product object, such as `image: "images/sunflower-keychain.jpg"`.
4. In `renderProducts()`, replace the `<span class="product-emoji"...>` line with:
   `<img class="product-photo" src="${product.image}" alt="${product.name}">`
5. Add this CSS:
   `.product-photo { width: 100%; height: 100%; object-fit: cover; position: absolute; inset: 0; }`

## Publish it for everyone
A simple option is Netlify:
1. Create/sign in to a Netlify account.
2. Open the Netlify dashboard and choose **Add new site** / **Deploy manually** (wording may vary).
3. Drag the extracted website folder into the deploy area.
4. Netlify will provide a public website URL that you can share.
5. Test the link on your phone and ask a friend to open it too.

This is a front-end starter store. The cart creates an order message in WhatsApp; it does not process online payments, save orders to a database, or provide live inventory/order tracking.
