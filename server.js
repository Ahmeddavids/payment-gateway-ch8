require('dotenv').config();
const express = require('express');
const app = express();
const port = 3000;
require('./config/database'); 
const productRouter = require('./routes/productRouter');
const paymentRouter = require('./routes/paymentRouter');
const cors = require('cors');
const morgan = require('morgan');



app.use(cors({
  origin: '*'
}))
// Middleware to parse JSON requests
app.use(express.json());
app.use(morgan('dev'));

app.use(productRouter); 

app.use(paymentRouter);
// Sample route
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});