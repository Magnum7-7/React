const { body, validationResult } = require('express-validator');

const orderValidationRules = [
  body('full_name').trim().notEmpty().withMessage('ФИО обязательно'),
  body('phone').trim().notEmpty().withMessage('Телефон обязателен').isMobilePhone('ru-RU').withMessage('Неверный формат телефона'),
  body('email').trim().notEmpty().withMessage('Email обязателен').isEmail().withMessage('Неверный формат email'),
  body('address').trim().notEmpty().withMessage('Адрес обязателен'),
];

const validateOrder = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = {
  orderValidationRules,
  validateOrder
};