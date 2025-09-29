const express = require('express');
const authRoutes = require('./routes/authRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
require('dotenv').config();
const app = express();

const PORT = process.env.PORT;

app.use(express.json());

app.use('/api', authRoutes);
app.use('/api', reviewRoutes);

app.get('/', (req, res) => {
    res.send('Howdy, backend sure is buzzin! *awkwardly laughs');
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})