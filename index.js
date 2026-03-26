import express, { json } from "express";
const port = 3030;
const app = express();
app.use(express.json());
const students = [
  { id: 1, name: "Ann", subject: "maths" },
  { id: 2, name: "Bob", subject: "IT" },
  { id: 3, name: "Cloe", subject: "PE" },
];

app.get("/students/:id", (req, res) => {
  const id = +req.params.id;
  const student = students.find((x) => x.id == id);
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  res.status(200).json(student);
});

app.post("/students", (req, res) => {
  const { name, subject } = req.body;
  if (!name || !subject) {
    return res.status(400).json({ message: "Name and subject are required" });
  }
  const id = students[students.length - 1]?.id + 1;
  const student = { id: id, name: name, subject: subject };
  students.push(student);
  res.status(200).json(student);
});
app.put("/students/:id", (req, res) => {
  const id = +req.params.id;
  const student = students.find((x) => x.id == id);
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  const { name, subject } = req.body;
  if (!name || !subject) {
    return res.status(400).json({ message: "Name and subject required" });
  }
  student.subject = subject;
  student.name = name;
  res.status(200).json({ id, name, subject });
});
app.listen(port, () => {
  console.log(`App is running on port ${port}`);
});
