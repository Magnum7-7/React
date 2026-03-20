const pool = require('../db/connection');

const saveOrder = async (req, res) => {
  const { full_name, phone, email, address } = req.body;
  try {
    const sql = 'INSERT INTO orders (full_name, phone, email, address) VALUES (?, ?, ?, ?)';
    await pool.execute(sql, [full_name, phone, email, address]);

    res.json({ message: 'Заказ успешно сохранён' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
};

module.exports = { saveOrder };