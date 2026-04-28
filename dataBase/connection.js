const mysql = require('mysql2');

// יצירת החיבור למסד הנתונים
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'REDACTED', // הכניסי כאן את הסיסמה שלך
  database: 'SERVERPOJECT'       // שם ה-Database שיצרת ב-SQL
});

// בדיקה שהחיבור הצליח
connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err.message);
    return;
  }
  console.log('Connected to MySQL successfully!');
});

module.exports = connection;