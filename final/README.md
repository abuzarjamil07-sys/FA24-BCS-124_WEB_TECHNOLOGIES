
# Russet - Web Technologies Final Lab

**Name:** [Your Name]  
**Registration Number:** FA24-BCS-124

## Personal Numbers
- N = 24
- P = 12 products
- Q = 7 maximum quantity per product
- T = Rs. 2400 free shipping threshold

## Technologies
- Node.js
- Express.js
- EJS
- MongoDB
- Mongoose
- express-session
- connect-flash

## Setup

1. Install dependencies:

   npm install

2. Create `.env` using `.env.example`.

3. Start MongoDB locally.

4. Seed products:

   npm run seed

5. Start application:

   npm start

6. Open http://localhost:3000

## Environment Variables
- MONGO_URI
- SESSION_SECRET
- PORT

## Routes

| Method | Route | Purpose |
|---|---|---|
| GET | / | Homepage |
| GET | /products/:id | Product details |
| POST | /cart/add/:id | Add to cart |
| GET | /cart | View cart |
| POST | /cart/update/:id | Update quantity |
| POST | /cart/remove/:id | Remove product |
| POST | /cart/clear | Clear cart |

## Main Files
- app.js
- seed.js
- models/Product.js
- views/index.ejs
- views/product.ejs
- views/cart.ejs
- views/404.ejs
- views/partials/header.ejs
- views/partials/footer.ejs

## AI Tools Used
ChatGPT was used for coding assistance, debugging, and understanding implementation.
