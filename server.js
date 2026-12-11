
const express = require('express');
const cors = require('cors');

const db = require('./db.js');

const app = express();

app.use(cors());
app.use(express.json());


// 1. Add Candidate - POST
app.post('/candidates', (req, res) => {

    const {
        first_name,
        last_name,
        email,
        phone,
        qualification,
        skills,
        experience,
        location
    } = req.body;

    if (!first_name || !last_name || !email) {
        return res.status(400).json({
            message: "First name, last name and email are required"
        });
    }

    const sql = `
        INSERT INTO candidates
        (first_name, last_name, email, phone,
        qualification, skills, experience, location)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        first_name,
        last_name,
        email,
        phone,
        qualification,
        skills,
        experience ?? 0,
        location
    ], (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.status(201).json({
            message: "Candidate added successfully",
            candidateId: result.insertId
        });

    });
});


// 2. Get All Candidates - GET
app.get('/candidates', (req, res) => {

    const sql = "SELECT * FROM candidates";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.status(200).json(result);

    });
});


// 3. Get Candidate By ID - GET
app.get('/candidates/:id', (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM candidates WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Candidate not found"
            });
        }

        res.status(200).json(result[0]);

    });
});


// 4. Update Candidate - PUT
app.put('/candidates/:id', (req, res) => {

    const id = req.params.id;

    const {
        first_name,
        last_name,
        email,
        phone,
        qualification,
        skills,
        experience,
        location
    } = req.body;

    const sql = `
        UPDATE candidates
        SET first_name = ?,
            last_name = ?,
            email = ?,
            phone = ?,
            qualification = ?,
            skills = ?,
            experience = ?,
            location = ?
        WHERE id = ?
    `;

    db.query(sql, [
        first_name,
        last_name,
        email,
        phone,
        qualification,
        skills,
        experience ?? 0,
        location,
        id
    ], (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Candidate not found"
            });
        }

        res.status(200).json({
            message: "Candidate updated successfully"
        });

    });
});


// 5. Delete Candidate - DELETE
app.delete('/candidates/:id', (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM candidates WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Candidate not found"
            });
        }

        res.status(200).json({
            message: "Candidate deleted successfully"
        });

    });
});


// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
