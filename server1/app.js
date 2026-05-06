const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

// הלוג הכללי - מצוין שהוא כא
//app.use("/comments", require('./routes/posts'));

// הגדרת הראוטים
app.use("/users", require("./routes/userRoutes"));
app.use("/posts", require("./routes/postRoutes"));

// הנה השורה שהייתה חסרה/שבורה:
app.use("/todos", require("./routes/todoRoutes")); 

app.listen(3001, () => {
  console.log("Server running on port 3001");
});