const express = require("express");
const app = express();

app.use(express.json());

const studentRoutes = require("./routes/studentRoutes");
const courseRoutes = require("./routes/courseRoutes");

const errorHandler = require("./middleware/errorHandler");

app.use("/api/students", studentRoutes);
app.use("/api/courses", courseRoutes);

app.use(errorHandler);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});