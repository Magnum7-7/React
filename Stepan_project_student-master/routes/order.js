const express = require('express');
const router = express.Router();

const { saveOrder } = require('../controllers/orderController');
const { orderValidationRules, validateOrder } = require('../middleware/validateOrder');

router.post('/order', orderValidationRules, validateOrder, saveOrder);

module.exports = router;