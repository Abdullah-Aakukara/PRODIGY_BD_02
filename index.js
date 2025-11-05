const express = require('express');
const {Pool} = require('pg');
const app = express();
const PORT = 3000;

// Request Parser
app.use(express.json());

const pool = new Pool ({
  user: 'postgres', 
  host: 'localhost',
  database: 'Prodigy_BD_02', 
  password: 'asa78603', 
  port: 5432, 
});

// Logger Middleware 
app.use((req, res, next) => {
    console.log(`${req.method} request for ${req.originalUrl}`);
    next();
});

// Special param middleware
app.param('id', async (req, res, next, value) => {
    try {
        const result = (await pool.query('SELECT * FROM users WHERE id = $1', [Number(value)]));
        if (result.rows.length === 0) {
            res.status(404).json({error: 'ID not found!'});
            return;
        }
        req.user = result.rows[0];
        next();
    } catch(error) {
        console.error('DB error: ', error);
        res.status(500).json({error: 'Internal server error'});
    }
})

// Validation Middleware
const requestValidationMiddleware = (req, res, next) => {
    if (typeof (req.body) !== 'object' || !req.body || Array.isArray(req.body)) {
        res.status(400).json({
            error: 'Sumbitted User must contain non-null object'
        })
        return;
    }
    next();
}

// Express Routes integrated with PostgreSQL

// GET all users
app.get('/users', async (req, res) => {
    const result = await pool.query('SELECT * FROM users')
    res.status(200).json(result.rows);
});

// Route for single user
app.get('/users/:id', (req, res) => {
    
    res.status(200).json(req.user;
    
});

// POST (create) new user
app.post('/users', requestValidationMiddleware, async (req, res) => {

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const { name, age, email } = req.body;

    if (!(age > 0 && emailRegex.test(email) && name !== '')) {
        res.status(400).json({ error: 'Invalid Credentials!'})
        return;
    }

    try {
        const newUser = await pool.query('INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING *', [name, email, age]);
        res.status(201).json(newUser.rows[0]);
    } catch (error) {
        console.error('Something went wrong');
        res.status(500).json({error: 'Failed to create new user!'});
    }
})

// PUT (updating) an existing user
app.put('/users/:id', requestValidationMiddleware, async (req, res) => {

    const { name, age, email } = req.body;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!(typeof (age) === 'number' && age > 0 && name !== '' && emailRegex.test(email))) {
        res.status(400).json({ error: 'Invalid Credentials, check name, age and email!' })
        return;
    }

    try {
        await pool.query('UPDATE users SET name = $1, email = $2, age = $3 WHERE id = $4', [name, email, age, req.user.id]);
        
        Object.assign(req.user, req.body);
        res.status(200).json(req.user);
    } catch (error) {
        console.error('DB Error: ', error);
        res.status(500).json({error: 'Internal server error, TRY AGAIN AFTER FEW MINUTES!'});
    }

})

// DELETE a user
app.delete('/users/:id', async (req, res) => {
    
    try {
        await pool.query(
            'DELETE FROM users WHERE id = $1', [req.user.id]
        );
        res.status(200).json({message:`User (ID:${req.user.id}) has been deleted successfully!`});
    } catch (error) {
        console.error("DB error: ", error);
        res.status(500).json('INTERNAL SERVER ERROR, TRY AGAIN AFTER FEW MINUTES!');
    }
})

app.listen(PORT, () => {
    console.log('Server is running on PORT No.' + PORT);
})