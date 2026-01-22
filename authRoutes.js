const express = require("express");
const bcrypt = require("bcrypt");

const users = require('./users');

const router = express.Router();


// REGISTER PAGE
router.get("/register", (req, res) => 
{
    res.sendFile("register.html", { root: "public" });
});


// SIGNING - IN
router.post("/register", async (req, res) => 
{
    const { fullName, username, email, password } = req.body;

    
    if(!fullName || !username || !email || !password) 
    {
        return res.redirect("/register?error=empty");
    }


    const userExists = users.find(
        (user) => user.email === email || user.username === username
    );

    if(userExists) 
    {
        return res.redirect("/register?error=exists");
    }


    const hashedPassword = await bcrypt.hash(password, 10);

    
    const newUser = 
    {
        id: users.length + 1,
        fullName,
        username,
        email,
        password: hashedPassword,
    };

    users.push(newUser);

    
    res.redirect("/login");
});


// LOG-IN PAGE
router.get("/login", (req, res) =>
{
    res.sendFile("login.html", { root : "public" });
});


// LOGING - IN
router.post("/login", async (req, res) =>
{
    const { username, password } = req.body;


    if(!username || !password)
    {
        alert("PLEASE FILL ALL THE FIELDS!");
        return res.redirect("/login?error=empty");
    }


    const userValid = users.find( 
        (user) => user.username === username
    );

    if(!userValid)
    {
        return res.redirect("/login?error=username");
    }


    const passwordMatch = await bcrypt.compare( password, userValid.password );

    if(!passwordMatch)
    {
        return res.redirect("/login?error=password");
    }


    req.session.userId = userValid.id;


    res.redirect("/dashboard");
});


// DASHBOARD
router.get("/dashboard", (req, res) =>
{
    if(!req.session.userId)
    {
        return res.redirect("/?error=login");
    }


    const user = users.find(
        (u) => u.id === req.session.userId
    );
    
    res.sendFile("dashboard.html", { root: "public" });
});


// LOG OUT
router.get("/logout", (req, res) => 
{
    req.session.destroy((err) => 
    {
        if(err) 
        {
            console.log(err);
            return res.redirect("/dashboard"); 
        }

        res.clearCookie("connect.sid");


        res.redirect("/");
    });
});



router.get("/check-session", (req, res) => {
  res.json(req.session); // sends session data to browser
});

module.exports = router;