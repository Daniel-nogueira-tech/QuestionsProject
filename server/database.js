const sqlite3 = require('sqlite3').verbose();

const DBSOURCE = "quiz.db";

const db = new sqlite3.Database(DBSOURCE, (err) => {
    if (err) {
        console.error(err.message);
        throw err;
    } else {
        console.log('Connected to the SQLite database.');
        
        // Create Questions Table
        db.run(`CREATE TABLE IF NOT EXISTS questions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            subject TEXT NOT NULL,
            subtopic TEXT NOT NULL,
            text TEXT NOT NULL,
            correct_answer TEXT NOT NULL,
            summary TEXT,
            resolution TEXT
        )`, (err) => {
            if (err) {
                // Table already created
            } else {
                // Insert some default data if needed
            }
        });

        // Create History Table
        db.run(`CREATE TABLE IF NOT EXISTS history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            question_id INTEGER,
            is_correct BOOLEAN,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(question_id) REFERENCES questions(id)
        )`, (err) => {
             if (err) {
                 // Table already created
             }
        });
    }
});

module.exports = db;
