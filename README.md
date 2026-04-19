# 💳 Payment Gateway Integration (Node.js + Razorpay)

## 📌 Overview

This project is a full-stack payment gateway integration using Node.js, Express, EJS, PostgreSQL, and Razorpay. It demonstrates a complete payment flow including order creation, payment processing, verification, and transaction storage.

---

## 🚀 Features

* Create payment orders using Razorpay API
* Secure payment processing via Razorpay Checkout
* Payment verification using HMAC SHA256 signature
* Store transactions in PostgreSQL database
* Success page for better user experience
* Clean project structure 

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Frontend:** EJS, HTML, CSS
* **Database:** PostgreSQL
* **Payment Gateway:** Razorpay

---

## 📂 Project Structure

```
Payment_Gateway/
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── config/
│   ├── services/
│   └── index.js
│
├── frontend/
│   ├── views/
│   └── public/
│
├── .env
├── .gitignore
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone <https://github.com/Himanshu1044/Payment_Gateway>
cd Payment_Gateway
```

### 2. Install dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file in the backend folder:

```
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_secret_key

DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=your_db_name

PORT=5000
```

---

### 4. Setup Database

Create a table:

```sql
CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    order_id TEXT,
    payment_id TEXT,
    signature TEXT,
    amount INTEGER,
    status TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

### 5. Run the server

```bash
npm start
```

or

```bash
nodemon index.js
```

---

## 💳 Payment Flow

1. User clicks "Pay"
2. Backend creates Razorpay order
3. Razorpay checkout opens
4. User completes payment
5. Frontend sends payment details to backend
6. Backend verifies signature
7. Payment stored in database
8. User redirected to success or failure page

---

## 🔐 Payment Verification Logic

The backend verifies payments using:

* `razorpay_order_id`
* `razorpay_payment_id`
* `razorpay_signature`

It generates a signature using HMAC SHA256 and compares it with the received signature.

---

---


## 📈 Future Improvements

* User authentication system
* Payment history per user
* Webhooks integration
* Improved UI/UX
* Refund handling

---

## 👨‍💻 Author

Himanshu

---

## 📄 License

This project is for learning purposes.
