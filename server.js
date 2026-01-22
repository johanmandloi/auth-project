const express = require('express');
const session = require('express-session');

const authRoutes = require('./authRoutes');

const app = express();
const PORT = 3000

// TAKING USER INPUT
app.use(express.json());
app.use(express.urlencoded({ extended : true }));

// CONTROLS SESSION
app.use(
  session({
    secret: "johan19",
    resave: false,
    saveUninitialized: false,
  })
);

// REDIRECT TO INDEX.HTML ON '/'
app.use(express.static("public"));

// REDIRECT TO DIFF PAGES
app.use(authRoutes);

app.listen(PORT, () =>
{
    console.log(`Server running on port : http://localhost:${PORT}`);
})

