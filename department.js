const express = require("express");
const app = express();

app.use(express.json());

let departments = [
    { id: 1, name: "Computer Science" },
    { id: 2, name: "Information Science" }
];

app.get("/departments", (req, res) => {
    res.json(departments);
});

app.post("/departments", (req, res) => {
    departments.push(req.body);
    res.json({ message: "Department added", data: req.body });
});

app.listen(5003, () => {
    console.log("Department Service running on port 5003");
});