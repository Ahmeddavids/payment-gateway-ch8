const crypto = require('crypto');
const secretKey = process.env.KORA_SECRET;

exports.verifyWebhookSignature = (req, res, next) => {
  const hash = crypto.createHmac('sha256', secretKey).update(JSON.stringify(req.body.data)).digest('hex');

   if (hash === req.headers['x-korapay-signature']) {
     // Continue with the request functionality
     next()
   } else {
     // Don’t do anything, the request is not from us.
     return res.status(400).json({
      message: 'Invalid signature'
     })
   }
};