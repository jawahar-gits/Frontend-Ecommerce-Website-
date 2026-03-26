const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

// Create express app
const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// DB Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "jawahar@sql456",   // keep empty if no password
    database: "reviewdb"
});

// Check DB connection
db.connect((err) => {
    if (err) {
        console.log("DB Error:", err);
    } else {
        console.log("Database Connected");
    }
});

// Review POST route
app.post("/addreview", (req, res) => {
    const { username, rating, review } = req.body;

    const sql = "INSERT INTO reviews (username, rating, review) VALUES (?, ?, ?)";
    
    db.query(sql, [username, rating, review], (err, result) => {
        if (err) return res.json({ message: "Error", err });

//    return res.json({ message: "Review Added Successfully" });
    return res.redirect("/review.html");

});


});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});







