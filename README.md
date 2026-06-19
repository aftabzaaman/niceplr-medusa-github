# NicePLR Medusa Commerce Backend

This is the standalone headless commerce engine for NicePLR, built with MedusaJS.

## 🚀 Setup & Installation

1.  **Clone the repository:**
    ```bash
    git clone <your-medusa-repo-url>
    cd niceplr-medusa-backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure environment variables:**
    Copy `.env` and configure your Postgres database connection:
    ```text
    DATABASE_URL=postgres://<username>:<password>@<host>:<port>/<dbname>
    ```

4.  **Run migrations and seed data:**
    ```bash
    npx medusa db:migrate
    npx medusa db:seed --seed-path=./node_modules/@medusajs/medusa/dist/loaders/defaults.json
    ```

5.  **Run in development mode:**
    ```bash
    npm run dev
    ```

## 🐳 Render Deployment

To deploy this backend on Render:
1.  Create a **Web Service** on Render pointing to this GitHub repository.
2.  Choose the **Node** runtime.
3.  Set the build command: `npm install && npm run build`
4.  Set the start command: `npm run start`
5.  Add the environment variables in Render Dashboard (`DATABASE_URL`, `REDIS_URL`, `JWT_SECRET`, etc.).
