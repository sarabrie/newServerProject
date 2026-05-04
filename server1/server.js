// const express = require('express');
// const cors = require('cors');
// const db = require('./db/connection'); // חיבור לקובץ שיצרנו קודם

// const app = express();
// app.use(cors()); // מאפשר ל-React לגשת לשרת
// app.use(express.json()); // מאפשר לשרת לקרוא מידע (JSON) שנשלח אליו

// // דוגמה לנתיב (Route) שמביא את כל המשתמשים
// app.get('/users', (req, res) => {
//     const query = 'SELECT * FROM users';
//     db.query(query, (err, results) => {
//         if (err) return res.status(500).json(err);
//         res.json(results);
//     });
// });

// const PORT = 3001;
// app.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`);
// });