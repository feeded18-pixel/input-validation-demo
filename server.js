const express = require('express');
const validateInput = require('./middleware/validateInput');

const app = express();
app.use(express.json());

// Demo route
app.post('/register', validateInput, (req, res) => {
  const { name, email } = req.body;

  res.status(200).json({
    success: true,
    message: "User registered successfully",
    data: { name, email }
  });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
