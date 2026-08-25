# Pizzeria Application

A full-stack Pizzeria application built using **Angular**, **Node.js/Express**, and **MongoDB**.

## Technologies Used

* **Frontend:** Angular
* **Backend:** Node.js / Express
* **Database:** MongoDB
* **Database ODM:** Mongoose

## Ports and Database

| Component         | Details                                                  |
| ----------------- | -------------------------------------------------------- |
| Backend Server    | `http://localhost:8000`                                  |
| Angular Frontend  | `http://localhost:4200`                                  |
| MongoDB URL       | `mongodb://localhost:27017/pizzeria`                     |
| Database Name     | `pizzeria`                                               |
| Collections       | `pizzas`, `ingredients`, `orders`                        |
| LocalStorage Keys | `pizzeria-pizza-cart-24`, `pizzeria-ingredients-cart-24` |

### LocalStorage Keys

The application uses the browser's **LocalStorage** to maintain cart data.

| Key                            | Purpose                      |
| ------------------------------ | ---------------------------- |
| `pizzeria-pizza-cart-24`       | Stores pizza cart items      |
| `pizzeria-ingredients-cart-24` | Stores ingredient cart items |

These keys allow the application to preserve the selected pizza and ingredient cart items in the browser's LocalStorage.

# How to Execute the Project

Follow the steps below in the given order.

## Step 1: Seed the MongoDB Database

Open a terminal and navigate to the **Backend** folder:

```bash
cd Backend
```

Run the seed command:

```bash
npm run seed
```

This command inserts the initial/sample data into the MongoDB database.

The data is inserted into the following collections:

* `pizzas`
* `ingredients`

> **Note:** The seed script is designed for the **initial execution only**. It checks whether the data already exists before inserting it, so running the seed command again will not create duplicate initial data.

---

## Step 2: Start the Backend Server

Make sure you are inside the **Backend** folder:

```bash
cd Backend
```

Start the backend server:

```bash
npm start
```

The backend server will start on:

```text
http://localhost:8000
```

The backend will also connect to the MongoDB database:

```text
mongodb://localhost:27017/pizzeria
```

Keep this terminal running.

---

## Step 3: Start the Angular Frontend

Open a **new terminal** and navigate to the Angular frontend folder:

```bash
cd Frontend-Angular
```

Start the Angular development server:

```bash
ng serve
```

The Angular application will be available at:

```text
http://localhost:4200
```

Open the URL in your browser:

```text
http://localhost:4200
```

---

# Execution Order

For the **first execution**, follow this order:

```text
1. Backend → npm run seed
       ↓
2. Backend → npm start
       ↓
3. Frontend → ng serve
       ↓
4. Open http://localhost:4200
```

For **subsequent executions**, the database does not need to be seeded again:

```text
1. Backend → npm start
       ↓
2. Frontend → ng serve
       ↓
3. Open http://localhost:4200
```

## MongoDB Collections

After successful execution, the `pizzeria` database contains the following collections:

```text
pizzeria

├── pizzas
├── ingredients
└── orders
```

The `pizzas` and `ingredients` collections are populated with the initial sample data by the seed script.

The `orders` collection stores customer order information generated through the application.
