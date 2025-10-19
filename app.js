/*
Instructions:
-Make the database in MySQL
-Update MySLQ credentials in ".env"
-run "npm init -y" in project directory
-run "npm install express" in project directory
-run "npm install dotenv" in project directory
-add the following script under "scripts" in "package.json":
    "start": "node app.js" 
-To start, open command prompt (in project directory) and run "npm start"
*/

const express = require('express');
const db = require('./database');

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

// simple route to get all users
app.get('/users', (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if(err){
            res.status(500).json({error: err.message});
            return;
        }
        res.json(results);
    });
});

// Route to add a new user
app.post('/users', (req, res) => {
    const {name, email} = req.body;

    db.query(
        'INSERT INTO users (name, email) VALUES (?, ?)',
        [name, email],
        (err, results) => {
            if(err){
                res.status(500).json({error: err.message});
                return;
            }
            res.json({id: results.insertId, name, email});
        }
    );
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});