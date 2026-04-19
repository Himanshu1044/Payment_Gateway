import express from 'express';
import db from './config/db.js';
import { dirname } from 'path'
import { fileURLToPath } from 'url';
import instance from './services/razorpayService.js'
import { createOrder } from './controller/paymentController.js'
import paymentRoutes from './routes/paymentRoutes.js'

const app = express();
const PORT = process.env.PORT || 5000;
const __dirname = dirname(fileURLToPath(import.meta.url))

// middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname + '/../Frontend/public'))
app.set('view engine', 'ejs')
app.set('views', (__dirname + '/../Frontend/views'))

// Routes
app.get('/', (req, res) => {
    res.render('index')
})

app.post('/payment-success', (req, res) => {
    res.send('Thanks for payment')
})

app.get('/success', (req, res) => {
    res.render('success', { payment_id: req.query.payment_id });
});

app.get('/failure', (req, res) => {
    res.render('failure');
});

// payment history

app.get('/payments', async (req, res) => {
    const result = await db.query('SELECT * FROM payments ORDER BY created_at DESC');
    res.render('payments', { payments: result.rows });
});

app.use('/payment', paymentRoutes)

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
});

