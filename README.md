# ApniMarket

ApniMarket is a full-stack shopping app built with MongoDB, Express, React and Node.js. Shoppers can browse a catalogue, inspect product details and add products to their cart. The admin interface includes a form for adding products with a price, category, image and available quantity.

**Author** • Amit Kumar  
**Status** • In development

## How the cart works

When a shopper clicks **Add to cart**, React sends the product ID to Express. The API identifies the shopper from the verified login token. This keeps the user ID out of the request body.

1. An Axios interceptor adds the JWT to the request.
2. Express verifies the token and makes the decoded user ID available through `req.user.userId`.
3. The cart controller checks the product ID, availability and stock.
4. The controller creates a cart item for the shopper or increments the quantity of an existing item.

The product's `quantity` tracks available inventory. The cart item's `cartQuantity` tracks how many units the shopper wants.

## Technology

| Layer | Tools | Purpose |
| --- | --- | --- |
| Frontend | React, Vite, React Router, Tailwind CSS | Catalogue, product pages, forms and navigation |
| HTTP client | Axios | API requests and authentication headers |
| Backend | Node.js, Express | REST routes, middleware and validation |
| Database | MongoDB, Mongoose | Users, products and cart items |
| Authentication | JSON Web Tokens | Identify the signed-in user on protected routes |

## Run locally

Install Node.js and npm, and have a local MongoDB instance or MongoDB Atlas connection ready. Use separate terminals for the API and the React app.

### 1. Configure the API

Open the backend directory containing the Express app's `package.json`. Install dependencies and list the available scripts.

```sh
npm install
npm run
```

Set the database connection string and JWT signing secret in the backend environment. The example uses `MONGO_URI` for the database URL. Match that name to the variable passed to `mongoose.connect()` in your project.

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/apnimarket
SECRET_KEY=replace_with_a_random_secret
PORT=5000
```

Keep your local `.env` files out of Git. Store the signing secret and database credentials on the server only.

Start the backend using the script listed by `npm run`. For example, run `npm run dev` if the project defines a `dev` script. Check the terminal for a successful database connection.

### 2. Start the storefront

In the second terminal, open the frontend directory containing the Vite app's `package.json`. Check that the Axios base URL points to `http://localhost:5000/api`.

The Contact Us component reads an optional public email address from the frontend environment. To display a support address, set it in the frontend `.env` before starting Vite.

```dotenv
VITE_SUPPORT_EMAIL=support@example.com
```

Replace the example address with your own or leave the variable unset.

```sh
npm install
npm run dev
```

Open [the storefront](http://localhost:5173) or use the URL printed by Vite. If Vite selects a different port, update the Express CORS configuration to allow that origin.

## API quick reference

Paths below are relative to `http://localhost:5000/api`.

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/user/login` | Sign in and obtain a token |
| GET | `/product/` | Fetch the product catalogue |
| GET | `/product/:id` | Fetch one product by its MongoDB ID |
| POST | `/cart/items` | Add a product to the signed-in user's cart |

### Example cart request

Replace the token and sample product ID with values from your local app. Choose an active product with at least two units in stock to test repeated additions.

```http
POST /api/cart/items HTTP/1.1
Host: localhost:5000
Authorization: Bearer <your-token>
Content-Type: application/json

{
  "productId": "64f0a2b7c1d2e3f456789abc"
}
```

## Manual checks

| Action | Expected result |
| --- | --- |
| Open a product from the catalogue | The detail page shows the same product and price. |
| Add the same available product twice | One cart entry has a quantity of two. |
| Sign in with another account | The first shopper's cart items stay private. |
| Submit a malformed product ID while signed in | The API returns a 400 response. |
| Send a cart request without a token | The API rejects the request and leaves the cart unchanged. |

## Troubleshooting

- **401 on a protected route** — Sign in again and inspect the request in the browser's Network panel. The header should contain `Bearer`, one space and the token.
- **Mongoose reports that user is required** — Check that login signs a `userId` claim, authentication runs before the cart controller, and the controller assigns that ID to the cart item's `user` field.
- **The catalogue is empty** — Check the product request's status and response. If the API returns an empty array, verify the database connection and add a product using the admin form.
