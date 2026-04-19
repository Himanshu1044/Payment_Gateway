import Razorpay from 'razorpay'
import instance from '../services/razorpayService.js'
import crypto from 'crypto'
import db from '../config/db.js'

export const createOrder = async (req, res) => {
    try {
        const options = {
            amount: 50000,
            currency: 'INR',
            receipt: 'receipt_order_1'
        };
        const order = await instance.orders.create(options)
        res.status(200).json(order)
    } catch (err) {
        console.log('Error creating order', err)
        res.status(500).render('500')
    }
}

export const verifyPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const secret = process.env.RAZORPAY_KEY_SECRET;

    const generated_signature = crypto.createHmac('sha256', secret).update(razorpay_order_id + "|" + razorpay_payment_id).digest("hex")

    if (generated_signature === razorpay_signature) {
        await db.query(`INSERT INTO payments 
       (order_id, payment_id, signature, amount, status) 
       VALUES ($1, $2, $3, $4, $5)`,
            [
                razorpay_order_id,
                razorpay_payment_id,
                razorpay_signature,
                500,
                "SUCCESS"
            ])
        return res.json({ success: true });
    } else {
        return res.json({ success: false });
    }
}
