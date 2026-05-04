const express = require('express');
const app = express();

app.use(express.json());

// Data store
let users = [];
let nextId = 1;

// Middleware
app.use((req, res, next) => {
  const time = new Date().toLocaleTimeString();
  console.log(`Request received at: ${time}`);
  console.log(`${req.method} ${req.url}`);
  next();
});

// GET /
app.get('/', (req, res) => {
  res.json({ 
    message: "Server Running",
    time: new Date()
  });
});

// GET /users
app.get('/users', (req, res) => {
  res.json({
    message: "Users fetched successfully",
    time: new Date(),
    users: users
  });
});
// POST /users - naya user add karo
app.post('/users', (req, res) => {
  const { name, email } = req.body;

  // Check - name ya email missing hai?
  if (!name || !email) {
    return res.status(400).json({
      message: "Name aur email dono chahiye!",
      time: new Date()
    });
  }

  // Check - duplicate email?
  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.status(400).json({
      message: "Yeh email pehle se exist karta hai!",
      time: new Date()
    });
  }

  // Naya user banao
  const newUser = { id: nextId++, name, email };
  users.push(newUser);

  res.status(201).json({
    message: "User successfully add ho gaya!",
    time: new Date(),
    user: newUser
  });
});

app.listen(3000, () => {
  console.log('Server chal raha hai port 3000 pe');
});