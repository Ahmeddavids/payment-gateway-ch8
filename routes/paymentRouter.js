const router = require('express').Router();
const { initializePayment, getAllPaymentHistory, verifyPayment, paymentWebhook } = require('../controllers/paymentController');
const { verifyWebhookSignature } = require('../middleware/verifyWebhookSignature');

router.post('/payments/:productId', initializePayment);

router.get('/verify-payment', verifyPayment);

router.get('/payment-history', getAllPaymentHistory);

router.post('/payment-webhook', verifyWebhookSignature,paymentWebhook);



module.exports = router;