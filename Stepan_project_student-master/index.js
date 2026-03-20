const express = require('express');
const app = express();
require('dotenv').config();

const orderRoutes = require('./routes/order');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Подключаем роуты
app.use('/', orderRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});