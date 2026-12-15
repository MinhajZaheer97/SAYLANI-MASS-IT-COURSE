// cors() with no options: every website may read the responses (class 7 and 8).
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors()); // before the routes
app.use(express.json());
app.get('/products', (req, res) => {
 res.json([{ id: 1, title: 'Cricket Bat', price: 1200 }]);
});
app.put('/products/:id', (req, res) => {
 res.json({ message: 'Product updated' });
});
app.listen(3000, (error) => {
 if (error) throw error;
 console.log('Server is running on port 3000');
});
    