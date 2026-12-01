# SweetTreats – Full Stack Bakery Website

A complete learning mini-project for Full Stack Web Development Practicals 6–14.

## Features
- React + Vite multi-page website using React Router (Home, About, Products, Contact, Sweet Tips, Admin)
- Contact form with client-side validation and server-side API submission
- Public API integration using JSONPlaceholder (`useEffect`, loading and error states, search)
- Node.js + Express REST API with GET all, GET one, POST, PUT and DELETE
- MongoDB database using Mongoose
- Admin page to create, edit and delete products
- Postman collection for API testing
- Git/GitHub instructions and `.gitignore`
- Responsive bakery-themed UI with product photography

## Requirements
- Node.js 18+
- MongoDB Community Server running locally OR a MongoDB Atlas connection string

## 1. Start MongoDB
For local MongoDB, make sure the MongoDB service is running. The default database name is `sweettreats`.

## 2. Backend setup
Open a terminal in the `backend` folder:

```bash
npm install
```

Create `.env` by copying `.env.example` and keep these values (or use your Atlas URI):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/sweettreats
CLIENT_URL=http://localhost:5173
```

Start the server:

```bash
npm run dev
```

Check:
- http://localhost:5000/
- http://localhost:5000/api/health
- http://localhost:5000/api/products

The first run automatically inserts sample bakery products if the collection is empty.

## 3. Frontend setup
Open a second terminal in the `frontend` folder:

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally http://localhost:5173).

## 4. Admin CRUD
Open **Admin** from the navigation bar. Add a product with name, category, price, stock, description and image URL. Edit and delete products there. Changes are saved in MongoDB.

## 5. API routes
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get one product |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| POST | `/api/contact` | Submit contact form |
| GET | `/api/health` | Check API/database status |

## 6. Practical 11 – Postman
Import `postman/SweetTreats.postman_collection.json` into Postman.
Set collection variable `baseUrl` to `http://localhost:5000`.
For POST and PUT, use Body → raw → JSON. A sample product body:

```json
{
  "name": "Strawberry Cupcake",
  "category": "Cupcake",
  "price": 120,
  "quantity": 15,
  "description": "Soft vanilla cupcake topped with strawberry cream.",
  "image": "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=900"
}
```

## 7. Practical 13 – Git and GitHub
From the project root:

```bash
git init
git add .
git commit -m "Create SweetTreats full stack mini project"
git branch feature/readme
git checkout feature/readme
# Make a small README change, then:
git add README.md
git commit -m "Update project documentation"
git checkout main
git merge feature/readme
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Do not upload `node_modules`, `.env`, passwords or database credentials.

## Practical mapping
- Practical 6: React Router pages + validated Contact form
- Practical 7: Sweet Tips page fetches JSONPlaceholder posts
- Practical 8: Express server + multiple routes
- Practical 9: Five REST CRUD endpoints
- Practical 10: MongoDB + Mongoose model + persistent CRUD
- Practical 11: Postman collection
- Practical 12: React frontend connected to Express/MongoDB
- Practical 13: Git commands, `.gitignore`, README
- Practical 14: Complete SweetTreats mini project

## Notes
- Product photos use Unsplash image URLs and therefore need an internet connection to display.
- The frontend and backend run in two separate terminals.
- The contact form stores submissions in MongoDB.
- This is an educational project; the Admin page is not protected by authentication.
