# Prodigy InfoTech Internship - Task 02: Database Integration

## Project Overview

This project is an advanced version of Task 01. It enhances the CRUD REST API by migrating from an in-memory `Map` to a **persistent PostgreSQL database** for data storage.

This was developed as Task 02 for the Prodigy InfoTech Backend Developer Internship (October 2025). The API now uses `node-postgres` (`pg`) to connect to a relational database, making the data persistent across server restarts.

---

## Technologies Used

-   **Backend:** Node.js, Express.js
-   **Database:** PostgreSQL
-   **Node.js Driver:** `node-postgres` (pg)
-   **Language:** JavaScript (ES6+ with Async/Await)

---

## Key Features & Upgrades

-   **Persistent Storage:** All user data is now stored in a PostgreSQL database, ensuring data integrity and persistence.
-   **Asynchronous Operations:** All database queries are handled asynchronously using `async/await` to prevent blocking the event loop.
-   **SQL Integration:** Replaced all in-memory `Map` functions with raw SQL queries (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) for full database-level CRUD operations.
-   **Error Handling:** Includes `try...catch` blocks for all database operations to handle potential SQL errors or connection issues gracefully.

---

## API Endpoints

The API endpoints remain the same, but their logic is now backed by a SQL database:

| Method | Endpoint      | Description                                     |
| :----- | :------------ | :---------------------------------------------- |
| `GET`  | `/users`      | Fetches all users from the `users` table.       |
| `GET`  | `/users/:id`  | Fetches a single user by their `id`.            |
| `POST` | `/users`      | Creates a new user in the `users` table.        |
| `PUT`  | `/users/:id`  | Updates an existing user in the `users` table.  |
| `DELETE`| `/users/:id`  | Deletes a user from the `users` table.          |

---

## How to Run Locally

### Prerequisites

You must have **Node.js** and **PostgreSQL** installed and running on your machine.

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone [https://github.com/your-username/PRODIGY_BD_02.git](https://github.com/your-username/PRODIGY_BD_02.git)
    ```
2.  **Navigate to the project directory:**
    ```sh
    cd PRODIGY_BD_02
    ```
3.  **Install the dependencies:**
    ```sh
    npm install
    ```
4.  **Set up your database:**
    * Create a new PostgreSQL database (e.g., `Prodigy_BD_02`).
    * Create the `users` table using the following SQL command:
        ```sql
        CREATE TABLE users (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            age INT NOT NULL
        );
        ```
    * Update the `pool` connection object in `index.js` with your local PostgreSQL username, password, and database name.

5.  **Start the server:**
    ```sh
    node index.js
    ```
The server will start running on `http://localhost:3000`.

---