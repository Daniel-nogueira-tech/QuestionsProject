const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./database.js');

const app = express();
const HTTP_PORT = 8000;

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Logging Middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Start server
app.listen(HTTP_PORT, () => {
    console.log(`Server running on port ${HTTP_PORT}`);
});

// Root endpoint
app.get("/", (req, res, next) => {
    res.json({ "message": "Ok" });
});

// Get all Subjects and Subtopics (Aggregated)
app.get("/api/subjects", (req, res, next) => {
    const sql = "SELECT DISTINCT subject, subtopic FROM questions ORDER BY subject, subtopic";
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "data": rows
        });
    });
});

// Get Questions (Optional: Filter by subtopic)
app.get("/api/questions", (req, res, next) => {
    let sql = "SELECT * FROM questions";
    let params = [];

    if (req.query.subtopic) {
        sql += " WHERE subtopic = ?";
        params.push(req.query.subtopic);
    }

    db.all(sql, params, (err, rows) => {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "data": rows
        });
    });
});

// Create a new question
app.post("/api/questions", (req, res, next) => {
    const errors = [];
    if (!req.body.subject) errors.push("No subject specified");
    if (!req.body.subtopic) errors.push("No subtopic specified");
    if (!req.body.text) errors.push("No question text specified");
    if (!req.body.correct_answer) errors.push("No correct answer specified");

    if (errors.length) {
        res.status(400).json({ "error": errors.join(",") });
        return;
    }

    const data = {
        subject: req.body.subject,
        subtopic: req.body.subtopic,
        text: req.body.text,
        correct_answer: req.body.correct_answer,
        summary: req.body.summary,
        resolution: req.body.resolution
    };

    const sql = 'INSERT INTO questions (subject, subtopic, text, correct_answer, summary, resolution) VALUES (?,?,?,?,?,?)';
    const params = [data.subject, data.subtopic, data.text, data.correct_answer, data.summary, data.resolution];

    db.run(sql, params, function (err, result) {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "data": data,
            "id": this.lastID
        });
    });
});

// Delete a question
app.delete("/api/questions/:id", (req, res, next) => {
    db.run(
        'DELETE FROM questions WHERE id = ?',
        req.params.id,
        function (err, result) {
            if (err) {
                res.status(400).json({ "error": err.message });
                return;
            }
            res.json({ "message": "deleted", changes: this.changes });
        });
});

// Update a question
app.put("/api/questions/:id", (req, res, next) => {
    const data = {
        subject: req.body.subject,
        subtopic: req.body.subtopic,
        text: req.body.text,
        correct_answer: req.body.correct_answer,
        summary: req.body.summary,
        resolution: req.body.resolution
    };
    db.run(
        `UPDATE questions set 
           subject = COALESCE(?,subject), 
           subtopic = COALESCE(?,subtopic), 
           text = COALESCE(?,text), 
           correct_answer = COALESCE(?,correct_answer), 
           summary = COALESCE(?,summary), 
           resolution = COALESCE(?,resolution) 
           WHERE id = ?`,
        [data.subject, data.subtopic, data.text, data.correct_answer, data.summary, data.resolution, req.params.id],
        function (err, result) {
            if (err) {
                res.status(400).json({ "error": err.message });
                return;
            }
            res.json({
                message: "success",
                data: data,
                changes: this.changes
            });
        });
});

// Record History
app.post("/api/history", (req, res, next) => {
    const data = {
        question_id: req.body.question_id,
        is_correct: req.body.is_correct
    };
    const sql = 'INSERT INTO history (question_id, is_correct) VALUES (?,?)';
    const params = [data.question_id, data.is_correct];
    db.run(sql, params, function (err, result) {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "id": this.lastID
        });
    });
});

// Dashboard Stats
app.get("/api/dashboard", (req, res, next) => {
    const sql = `
        SELECT 
            q.subject,
            q.subtopic,
            COUNT(case when h.is_correct = 1 then 1 else null end) as correct,
            COUNT(case when h.is_correct = 0 then 1 else null end) as incorrect
        FROM history h
        JOIN questions q ON h.question_id = q.id
        GROUP BY q.subject, q.subtopic
    `;
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "data": rows
        });
    });
});

// Flashcards (Wrong answers from previous day)
app.get("/api/flashcards", (req, res, next) => {
    // Get questions answered incorrectly 'yesterday'
    // We use SQLite's date function. 
    // Note: For testing purposes, you might want to remove certain filters, 
    // but here is the logic for "previous day's wrong answers".

    // Logic: Look for history entries where is_correct=0 AND date is yesterday.

    const sql = `
        SELECT DISTINCT q.* 
        FROM history h
        JOIN questions q ON h.question_id = q.id
        WHERE h.is_correct = 0 
        AND date(h.timestamp) = date('now', '-1 day', 'localtime')
    `;

    // DEBUG MODE: If you want to see ALL wrong answers regardless of date (for testing today), uncomment below:
    // const sql = `
    //    SELECT DISTINCT q.* 
    //    FROM history h
    //    JOIN questions q ON h.question_id = q.id
    //    WHERE h.is_correct = 0 
    // `;

    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "data": rows
        });
    });
});
