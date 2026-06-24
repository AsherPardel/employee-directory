import express from "express";
import employees from "#db/employees";
const app = express();
export default app;

app.get("/", (req, res) => {
  res.send(`Hello employees!`);
});

app.get("/employees", (req, res) => {
  res.send(employees);
});

app.get("/employees/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  const randomEmployee = employees[randomIndex];
  res.send(randomEmployee);
});

app.get("/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find((employee) => employee.id === id);
  if (!employee) {
    return res.status(404).send("there are no employees with that id");
  }
  res.send(employee);
});
