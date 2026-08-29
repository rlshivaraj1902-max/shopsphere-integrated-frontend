# ShopSphere — React E-Commerce Frontend

ShopSphere is a React-based e-commerce storefront built with Vite and connected to a ShopSphere/FastAPI backend.

The frontend supports:

- User registration and login
- JWT-based authentication
- Protected checkout and order pages
- Product listing from the backend
- Product search and category filtering
- Product detail pages
- Server-side shopping cart
- Cart quantity management
- Checkout/order creation
- Order history
- Responsive storefront navigation and footer

> **Important:** This repository contains the frontend application. The frontend expects a running backend API. The default backend URL is `http://127.0.0.1:8000`.

---

## 1. Project Overview

ShopSphere uses a client-server architecture:

```text
┌─────────────────────────────┐
│       ShopSphere UI         │
│       React + Vite          │
└──────────────┬──────────────┘
               │ HTTP / JSON
               │ Bearer JWT
               ▼
┌─────────────────────────────┐
│       ShopSphere API        │
│        FastAPI backend      │
│       Default port: 8000    │
└──────────────┬──────────────┘
               │
               ▼
        Backend database
```

The frontend does not keep the product catalog or cart as its primary source of truth. Products, categories, cart contents, authentication, and orders are obtained from the backend API.

---

## 2. Technology Stack

### Frontend

- React `19.2.7`
- React DOM `19.2.7`
- React Router DOM `7.18.1`
- Vite `8.1.1`
- JavaScript / JSX
- CSS
- Oxlint `1.71.0`

### Build and development tools

- Node.js
- npm
- Vite development server
- Oxlint for linting

### Backend integration

The frontend communicates with a backend API using the browser `fetch()` API.

The configured API base URL is:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

---

## 3. Features

### Authentication

Users can:

1. Create an account.
2. Log in with email and password.
3. Stay authenticated using a JWT stored in browser `localStorage`.
4. Load their current profile from the backend.
5. Log out.

Authentication state is managed by:

```text
src/Context/AuthContext.jsx
```

The stored token key is:

```text
shopsphere_token
```

Authenticated API requests automatically send:

```http
Authorization: Bearer <token>
```

---

### Product Catalog

The Products page loads products directly from the backend.

Available functionality:

- Product listing
- Product search by name
- Category filtering
- Stock display
- Price display
- Product description preview
- Add to cart
- Out-of-stock handling

The main product page is:

```text
/Product
```

Product details use:

```text
/product/:id
```

The frontend requests up to 100 products on the Products page:

```text
GET /products?limit=100
```

---

### Product Details

Each product has a dedicated page.

Example:

```text
/product/12
```

The detail page displays:

- Product name
- Price
- Description
- Stock
- Category
- Add-to-cart action

The product is loaded using:

```text
GET /products/{id}
```

Categories are loaded separately so the category name can be resolved from the product's `category_id`.

---

### Shopping Cart

The cart is server-side.

The frontend does not use a separate local product cart as the source of truth.

Cart state is managed by:

```text
src/Context/CartContext.jsx
```

Supported actions:

- Load cart
- Add product
- Increase quantity
- Decrease quantity
- Remove item
- Refresh cart
- Calculate total item count
- Calculate total price

The cart is automatically cleared from the frontend state when the user is not logged in.

---

### Checkout

Checkout is protected and requires authentication.

Route:

```text
/Checkout
```

The checkout process:

1. Reads the authenticated user's server-side cart.
2. Displays cart items.
3. Displays the total.
4. Sends a checkout request to the backend.
5. Refreshes the cart.
6. Redirects the user to Orders.

Checkout endpoint:

```text
POST /orders/checkout
```

### Current checkout limitation

The current frontend explicitly reflects the backend behavior:

- No shipping address form
- No phone-number field
- No payment gateway integration

The current backend checkout creates the order from the server-side cart. Address and phone information are not stored by the current backend integration.

---

### Orders

Authenticated users can view their order history.

Route:

```text
/Orders
```

The frontend requests:

```text
GET /orders
```

An individual order can also be requested through:

```text
GET /orders/{id}
```

The order list displays:

- Order ID
- Status
- Total amount
- Product IDs
- Quantity
- Item price

---

## 4. Application Routes

| Route          | Page                 | Authentication                      |
| -------------- | -------------------- | ----------------------------------- |
| `/`            | Home                 | Public                              |
| `/Product`     | Product catalog      | Public                              |
| `/product/:id` | Product details      | Public                              |
| `/Cart`        | Shopping cart        | Public UI, cart data requires login |
| `/Login`       | Login / registration | Public                              |
| `/Checkout`    | Checkout             | Protected                           |
| `/Orders`      | Order history        | Protected                           |

Protected routes are handled by:

```text
src/Components/ProtectedRoute.jsx
```

If a user attempts to access a protected page without authentication, they are redirected to:

```text
/Login
```

---

## 5. Project Structure

```text
.
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
├── .env
├── .oxlintrc.json
├── README.md
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── App.css
    │
    ├── assets/
    │   ├── hero.png
    │   ├── react.svg
    │   └── vite.svg
    │
    ├── Components/
    │   ├── Footer.jsx
    │   ├── Navbar.jsx
    │   ├── ProductCard.jsx
    │   └── ProtectedRoute.jsx
    │
    ├── Context/
    │   ├── AuthContext.jsx
    │   └── CartContext.jsx
    │
    ├── Data/
    │   └── Products.js
    │
    ├── Pages/
    │   ├── Home.jsx
    │   ├── Product.jsx
    │   ├── ProductDetails.jsx
    │   ├── Cart.jsx
    │   ├── Checkout.jsx
    │   ├── Login.jsx
    │   └── Orders.jsx
    │
    └── Services/
        └── api.js
```

---

## 6. Important Files

### `src/main.jsx`

Application entry point.

It initializes:

```text
StrictMode
  └── AuthProvider
       └── CartProvider
            └── App
```

This makes authentication and cart state available throughout the application.

---

### `src/App.jsx`

Defines the application's React Router configuration.

It connects URLs to page components and applies `ProtectedRoute` to authenticated pages.

---

### `src/Services/api.js`

Central API service.

It provides:

```text
authApi
productApi
categoryApi
cartApi
orderApi
```

It also:

- Reads `VITE_API_BASE_URL`
- Adds JSON headers
- Reads the JWT from `localStorage`
- Adds the Bearer token to authenticated requests
- Parses JSON responses
- Converts unsuccessful HTTP responses into JavaScript errors

---

### `src/Context/AuthContext.jsx`

Controls:

- Current user
- Authentication loading state
- Login
- Registration
- Logout
- Authentication restoration on page refresh

When a token already exists, the application calls:

```text
GET /users/me
```

to restore the current user.

---

### `src/Context/CartContext.jsx`

Controls:

- Cart state
- Cart loading state
- Cart refresh
- Add item
- Increase quantity
- Decrease quantity
- Remove item
- Total item count
- Total price

When cart items are returned by the backend, the frontend separately loads each corresponding product using:

```text
GET /products/{id}
```

---

### `src/Components/Navbar.jsx`

Contains:

- ShopSphere logo
- Home link
- Products link
- Cart link with item count
- Orders link for authenticated users
- Current user's name
- Login/logout action

---

### `src/Components/ProductCard.jsx`

Reusable product card component.

It displays:

- Product initial placeholder
- Stock
- Product name
- Description
- Price
- Add-to-cart button

---

### `src/Components/ProtectedRoute.jsx`

Protects authenticated routes.

It:

1. Waits for authentication state to finish loading.
2. Allows authenticated users to continue.
3. Redirects unauthenticated users to `/Login`.

---

### `src/Pages/Home.jsx`

Landing page with a ShopSphere hero section and link to the product catalog.

---

### `src/Pages/Product.jsx`

Product catalog page.

It loads:

```text
GET /products?limit=100
GET /categories
```

It supports client-side:

- Search
- Category filtering
- Add to cart

---

### `src/Pages/ProductDetails.jsx`

Displays a single backend product and resolves its category.

---

### `src/Pages/Cart.jsx`

Displays:

- Total item count
- Total price
- Cart items
- Item subtotal
- Quantity controls
- Remove action
- Checkout link

---

### `src/Pages/Login.jsx`

Provides both:

- Login mode
- Registration mode

Registration requires:

- Name
- Email
- Password

The password input requires at least 8 characters on the frontend.

---

### `src/Pages/Checkout.jsx`

Displays the authenticated user's cart and submits the backend checkout request.

---

### `src/Pages/Orders.jsx`

Loads and displays the authenticated user's orders.

---

### `src/Data/Products.js`

The previous static product data has been removed from active use.

The file currently contains an empty array because product information now comes from the ShopSphere backend.

---

## 7. API Contract

The frontend expects the following backend endpoints.

### Authentication

#### Register

```http
POST /users/register
Content-Type: application/json
```

The frontend sends the registration object:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login

```http
POST /users/login
Content-Type: application/x-www-form-urlencoded
```

The frontend sends:

```text
username=<email>
password=<password>
```

The response must provide an access token using:

```json
{
  "access_token": "..."
}
```

The token is saved under:

```text
localStorage["shopsphere_token"]
```

#### Current user

```http
GET /users/me
Authorization: Bearer <token>
```

---

### Products

#### List products

```http
GET /products
```

The product page currently requests:

```http
GET /products?limit=100
```

Optional frontend filtering is performed after the data is loaded.

#### Get product

```http
GET /products/{id}
```

Expected product fields used by the frontend include:

```json
{
  "id": 1,
  "name": "Example Product",
  "description": "Product description",
  "price": 999.99,
  "stock": 10,
  "category_id": 1
}
```

---

### Categories

```http
GET /categories
```

Category objects are expected to contain at least:

```json
{
  "id": 1,
  "name": "Category Name"
}
```

---

### Cart

#### Get cart

```http
GET /cart
Authorization: Bearer <token>
```

The frontend expects a response containing an `items` array.

#### Add item

```http
POST /cart
Authorization: Bearer <token>
Content-Type: application/json
```

Body:

```json
{
  "product_id": 1,
  "quantity": 1
}
```

#### Update item

```http
PUT /cart/{itemId}
Authorization: Bearer <token>
Content-Type: application/json
```

Body:

```json
{
  "quantity": 2
}
```

#### Remove item

```http
DELETE /cart/{itemId}
Authorization: Bearer <token>
```

---

### Orders

#### List orders

```http
GET /orders
Authorization: Bearer <token>
```

#### Get order

```http
GET /orders/{id}
Authorization: Bearer <token>
```

#### Checkout

```http
POST /orders/checkout
Authorization: Bearer <token>
```

No checkout request body is currently sent.

---

## 8. Expected Order Response

The Orders page currently reads fields similar to:

```json
{
  "id": 1,
  "status": "pending",
  "total_amount": 1999.98,
  "items": [
    {
      "id": 1,
      "product_id": 10,
      "quantity": 2,
      "price": 999.99
    }
  ]
}
```

The exact backend response can contain additional fields; the frontend only uses the fields listed above.

---

## 9. Environment Configuration

Create or update the `.env` file in the project root:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

For a deployed backend, replace the value:

```env
VITE_API_BASE_URL=https://your-api-domain.example
```

### Important Vite rule

Only environment variables beginning with:

```text
VITE_
```

are exposed to frontend application code.

Do not place secrets, database passwords, private keys, or backend credentials in a `VITE_` environment variable.

---

## 10. Prerequisites

Install:

- Node.js
- npm
- A running ShopSphere/FastAPI backend

Verify Node.js:

```bash
node --version
```

Verify npm:

```bash
npm --version
```

---

## 11. Installation

Clone or extract the project and open its root directory.

Install dependencies:

```bash
npm install
```

Make sure the `.env` file points to the running backend:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

---

## 12. Start the Development Server

Run:

```bash
npm run dev
```

Vite will print the local development URL in the terminal.

Open that URL in a browser.

---

## 13. Production Build

Create a production build:

```bash
npm run build
```

The generated production files are placed in:

```text
dist/
```

---

## 14. Preview the Production Build

After building:

```bash
npm run preview
```

This starts Vite's local production preview server.

---

## 15. Linting

Run the configured Oxlint command:

```bash
npm run lint
```

---

## 16. Available npm Scripts

| Command           | Purpose                           |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the Vite development server |
| `npm run build`   | Build the production application  |
| `npm run preview` | Preview the production build      |
| `npm run lint`    | Run Oxlint                        |

---

## 17. Application Flow

### First visit

```text
Open application
      ↓
AuthProvider checks localStorage
      ↓
Token exists?
   ┌──┴──┐
  No    Yes
  ↓      ↓
Public   GET /users/me
state       ↓
        User restored
```

---

### Login

```text
Login form
    ↓
POST /users/login
    ↓
Receive access_token
    ↓
Save shopsphere_token
    ↓
GET /users/me
    ↓
Set current user
    ↓
Navigate to Products
```

---

### Registration

```text
Registration form
       ↓
POST /users/register
       ↓
Login with submitted credentials
       ↓
Save JWT
       ↓
GET /users/me
       ↓
Authenticated application
```

---

### Add to Cart

```text
Product
   ↓
Add to Cart
   ↓
Authenticated?
 ┌──┴──┐
No    Yes
↓      ↓
Error  Check stock
          ↓
      POST /cart
          ↓
      GET /cart
          ↓
      Refresh product data
```

---

### Checkout

```text
Cart
 ↓
Proceed to Checkout
 ↓
ProtectedRoute
 ↓
Authenticated user?
 ↓
POST /orders/checkout
 ↓
Refresh cart
 ↓
Navigate to /Orders
```

---

## 18. Authentication and Authorization

The frontend uses JWT bearer authentication.

The token is stored in browser local storage:

```text
shopsphere_token
```

For authenticated requests, the API service automatically creates:

```http
Authorization: Bearer <token>
```

If `GET /users/me` fails while restoring an existing session, the frontend removes the stored token and treats the user as logged out.

### Security consideration

Because the token is stored in `localStorage`, this application should be evaluated for XSS risks before being used in a security-sensitive production environment.

A production architecture may choose a more hardened authentication strategy, such as secure, appropriately configured HTTP-only cookies, depending on the backend architecture.

---

## 19. Backend Requirements

For the frontend to work correctly, the backend should provide:

- User registration
- User login
- Current-user endpoint
- Product listing
- Product detail
- Category listing
- Authenticated cart operations
- Authenticated checkout
- Authenticated order listing
- Order detail

The backend should also allow the frontend origin through CORS.

For local development, the backend should permit requests from the Vite development origin.

---

## 20. CORS

If the frontend loads but API requests fail with browser CORS errors, configure the FastAPI backend to allow the frontend's origin.

A typical local frontend origin is similar to:

```text
http://localhost:5173
```

or:

```text
http://127.0.0.1:5173
```

The exact origin depends on how Vite is started.

CORS configuration belongs on the backend, not in the React frontend.

---

## 21. Error Handling

The central API helper checks HTTP status codes.

For unsuccessful requests, it attempts to read:

```json
{
  "detail": "Error message"
}
```

If no useful `detail` is available, it falls back to:

```text
Request failed
```

Authentication login falls back to:

```text
Invalid email or password
```

Some page-level actions currently display errors using browser `alert()` dialogs.

---

## 22. UI Behavior

### Product availability

If:

```text
product.stock < 1
```

the Add to Cart button is disabled and displays:

```text
Out of stock
```

### Cart quantity

The frontend prevents increasing an item's quantity above the product's current stock.

If the quantity is already `1` and the user clicks `-`, the cart item is removed.

### Empty cart

The Cart page provides a link back to the Products page.

### Empty orders

If no orders exist, the Orders page displays an empty-state message.

---

## 23. Styling and Assets

Main styles are located in:

```text
src/index.css
src/App.css
```

Static/public assets are located in:

```text
public/
```

Application assets are located in:

```text
src/assets/
```

The product cards and product details currently use a generated initial-letter placeholder rather than a backend product image.

For example, a product named:

```text
Laptop
```

will display:

```text
L
```

as its visual placeholder.

---

## 24. Current Limitations

The current frontend intentionally has a relatively small feature scope.

### Product images

The frontend does not currently consume a product image URL from the backend.

### Checkout details

The checkout UI does not currently collect:

- Shipping address
- Phone number
- Payment method
- Payment gateway information

### Payment integration

There is currently no payment gateway integration.

### Order detail UI

The frontend has an API method for:

```text
GET /orders/{id}
```

but there is no separate order-detail page currently implemented.

### Product pagination

The product page requests up to 100 products at once:

```text
/products?limit=100
```

There is no pagination control in the current UI.

### Notifications

Some actions use browser `alert()` dialogs instead of a dedicated toast/notification system.

### Static product data

`src/Data/Products.js` is no longer the active product source. Product data is fetched from the backend.

---

## 25. Recommended Production Improvements

Before using the application as a production storefront, consider adding:

1. Secure authentication/session handling.
2. Payment gateway integration.
3. Shipping address management.
4. Phone/contact information.
5. Product images from the backend.
6. Product pagination.
7. Backend-powered search and filtering.
8. Dedicated order-detail page.
9. Better loading and error states.
10. Toast notifications instead of `alert()`.
11. Form validation and user-friendly validation messages.
12. Accessibility improvements.
13. Automated tests.
14. API request cancellation and retry handling where appropriate.
15. Error logging/monitoring.
16. Environment-specific configuration.
17. HTTPS in production.
18. Strong backend CORS configuration.
19. Inventory consistency checks on checkout.
20. Payment/order failure recovery.
21. Empty and unavailable product states with stronger UX.
22. Responsive/mobile QA.
23. Performance optimization for large product catalogs.

---

## 26. Troubleshooting

### Problem: Products do not load

Check:

1. Is the backend running?
2. Is `VITE_API_BASE_URL` correct?
3. Can the browser reach the backend URL?
4. Is CORS configured?
5. Does `GET /products` return the expected JSON?

---

### Problem: Login fails

Check:

1. Backend login endpoint:

```text
POST /users/login
```

2. The endpoint accepts form-urlencoded credentials.
3. The response includes:

```json
{
  "access_token": "..."
}
```

4. The credentials are valid.
5. The backend is reachable.

---

### Problem: User is immediately logged out

The frontend calls:

```text
GET /users/me
```

after finding a stored token.

If that request fails, the token is removed.

Check:

- Token validity
- JWT configuration
- Backend authentication dependency
- CORS
- Backend `/users/me` response

---

### Problem: Add to Cart does nothing

Check:

- User is logged in.
- Product stock is greater than zero.
- Backend `POST /cart` is working.
- Backend accepts `product_id` and `quantity`.
- The JWT is valid.

---

### Problem: Checkout fails

Check:

- User is authenticated.
- Cart is not empty.
- Backend `POST /orders/checkout` is available.
- Server-side cart contains valid items.
- Inventory is available.
- Backend authentication and order creation are working.

---

### Problem: CORS error

Configure the FastAPI backend to allow the Vite frontend origin.

Do not attempt to solve browser CORS by adding arbitrary frontend request headers.

---

## 27. Development Checklist

Before starting development:

- [ ] Node.js installed
- [ ] npm installed
- [ ] Frontend dependencies installed
- [ ] Backend running
- [ ] `.env` configured
- [ ] CORS configured on backend
- [ ] Products endpoint working
- [ ] Categories endpoint working
- [ ] Authentication endpoints working
- [ ] Cart endpoints working
- [ ] Checkout endpoint working
- [ ] Orders endpoint working

---

## 28. Suggested Backend API Smoke Test

Before debugging the React UI, verify the backend independently.

At minimum, confirm these endpoint groups are available:

```text
/users/register
/users/login
/users/me

/products
/products/{id}

/categories

/cart
/cart/{itemId}

/orders
/orders/{id}
/orders/checkout
```

If these APIs work independently but the frontend does not, inspect:

- Browser console
- Network tab
- API base URL
- CORS
- JWT storage
- Response shapes

---

## 29. Deployment Notes

The frontend is a Vite single-page application.

A production deployment generally consists of:

```bash
npm install
npm run build
```

Then serve the generated:

```text
dist/
```

directory using a static web server or hosting platform.

Because React Router is used, the hosting platform must be configured to return the application's main HTML entry point for client-side routes.

For example, direct navigation to:

```text
/product/10
```

must still serve the React application rather than returning a server-side 404.

The production frontend must also point to the deployed backend through:

```env
VITE_API_BASE_URL=https://your-production-api.example
```

---

## 30. Environment Separation

Recommended setup:

### Local development

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

### Staging

```env
VITE_API_BASE_URL=https://staging-api.example.com
```

### Production

```env
VITE_API_BASE_URL=https://api.example.com
```

Do not commit private credentials or secrets into the frontend source code.

---

## 31. Code Conventions

The project currently uses:

- Functional React components
- React hooks
- Context API for global authentication/cart state
- React Router for navigation
- A centralized API service
- JSX
- JavaScript modules
- CSS stylesheets

The API layer is kept separate from UI components to make backend integration easier to maintain.

---

## 32. State Management

Global state is intentionally limited to two major concerns:

### Authentication state

Managed by:

```text
AuthContext
```

Contains:

```text
user
loading
isLoggedIn
login()
register()
logout()
```

### Cart state

Managed by:

```text
CartContext
```

Contains:

```text
cart
loading
totalItems
totalPrice
addToCart()
increaseQuantity()
decreaseQuantity()
removeFromCart()
refreshCart()
```

Product and page-specific state remains local to individual pages.

---

## 33. Data Flow Summary

```text
Backend
   │
   ├── Users ───────────────► AuthContext
   │
   ├── Products ────────────► Product page / Product details
   │
   ├── Categories ──────────► Product filters / Product details
   │
   ├── Cart ────────────────► CartContext
   │
   └── Orders ──────────────► Orders page
```

The UI requests fresh data after important cart mutations rather than treating the browser state as the permanent source of truth.

---

## 34. API Service Design

The shared `request()` function:

1. Reads the API base URL.
2. Reads the stored token.
3. Creates JSON headers.
4. Adds the Bearer token when available.
5. Sends the request.
6. Attempts to parse JSON.
7. Throws an error for non-2xx responses.
8. Returns the parsed response data.

This keeps authentication and common HTTP behavior centralized.

---

## 35. Browser Storage

The application currently stores only the authentication token in local storage under:

```text
shopsphere_token
```

The cart is retrieved from the backend rather than being persisted as the application's primary local-storage cart.

Clearing browser local storage logs the user out from the frontend because the JWT is removed.

---

## 36. Important Backend/Frontend Contract Notes

The frontend depends on the backend returning compatible field names.

### Product

```text
id
name
description
price
stock
category_id
```

### Category

```text
id
name
```

### Cart

The cart response must provide:

```text
items
```

Cart items must provide an item ID and:

```text
product_id
quantity
```

### Order

Orders must provide:

```text
id
status
total_amount
items
```

Order items must provide:

```text
id
product_id
quantity
price
```

Changing these backend field names requires corresponding frontend changes.

---

## 37. Project Status

The frontend is a functional ShopSphere e-commerce client with backend integration for:

- Authentication
- Products
- Categories
- Cart
- Checkout
- Orders

It is suitable as a development/integration base and can be extended with payment, shipping, images, pagination, advanced validation, testing, and production-grade authentication.

---

## 38. Quick Start

For the shortest setup path:

```bash
# 1. Install dependencies
npm install

# 2. Configure the backend URL
# .env
VITE_API_BASE_URL=http://127.0.0.1:8000

# 3. Start the frontend
npm run dev

# 4. For a production build
npm run build

# 5. Preview the production build
npm run preview
```

Make sure the ShopSphere backend is running before testing login, products, cart, checkout, or orders.

---

## 39. License

No explicit open-source license is included in the current project files.

If this project will be distributed publicly, add an appropriate `LICENSE` file and update this section.

---

## 40. Maintainer Notes

When extending this project:

- Keep backend calls in `src/Services/api.js`.
- Keep authentication behavior in `AuthContext`.
- Keep cart behavior in `CartContext`.
- Use `ProtectedRoute` for authenticated pages.
- Keep reusable UI in `src/Components`.
- Keep route-level screens in `src/Pages`.
- Update this README whenever API contracts or application behavior change.
