#transaction-system

A RESTful Node.js API that handles core financial operations including account management, wallet funding, peer-to-peer fund transfers, and withdrawals. Built with Node.js, Express, Knex.js, and MySQL

##Features

* **ACID Transactions:** Money operations (transfers and withdrawals) use database transactions to enforce balance integrity and prevent race conditions or double-spending.
* **Audit Trail:** Every financial operation creates an immutable entry in a dedicated `transactions` ledger.
* **Faux Authentication:** Uses JWT tokens to simulate authenticated user sessions without requiring a full auth infrastructure.
* **Fail-Fast Environment Validation:** Ensures critical configuration variables are present on startup before boot.


##Tech Stack 

* **Runtime:** Node.js
* **Framework:** Express.js
* **Query Builder / ORM:** Knex.js
* **Database:** MySQL
* **Authentication:** JSON Web Tokens (JWT) & bcryptjs


## Getting Started

### 1. Clone the Repository

git clone <your-github-repo-url>
cd transaction-system

### 2. Install Dependencies

npm install


### 3. Setting up the Environment Variables

PORT=5000
NODE_ENV=development

DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=actual password
DB_NAME=transaction-system
DB_PORT=3306
JWT_SECRET=secret_key


### 4a. Create Database and Run Migrations

CREATE DATABASE transaction_db;


### 4b. Run Migrations to build the tables

npx knex migrate:latest


### Run the Server 

npm run dev (development mode)

npm start (Production mode)

The server will run on http://localhost:5000


### API Endpoints
POST /api/v1/auth/register - Create a new user account

POST /api/v1/auth/login - Authenticate and receive a Bearer JWT token



### Wallet Endpoints

token should be passed in the header in your test tool (postman)
Content-Type | application/json
Authorization | Bearer <token>


POST /api/v1/wallet/fund - Add funds to authenticated user balance

{
  "amount": 10000
}

POST /api/v1/wallet/withdraw - Withdraw funds from balance

{
  "amount": 1000
}

POST /api/v1/wallet/transfer - Transfer funds to another user via email

{
  "recipientEmail": "recipient@gmail.com",
  "amount": 2500
}