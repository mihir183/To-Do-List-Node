const express = require("express");
const crypto = require("crypto");
require("dotenv").config();
const PORT = process.env.PORT;
const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.get("/", (req, res) => {
  res.send("server running");
});


let taskList = [];

//get All Task
app.get("/api/task", (req, res) => {
  if (taskList.length === 0) {
    return res.send({
      success: false,
      message: "no records"
    });
  }

  res.send({
    success: true,
    records: taskList
  });
});

// get Task By ID
app.get("/api/task/:id", (req, res) => {
  const task = taskList.find(ele => ele.id === req.params.id);

  if (!task) {
    return res.send({
      success: false,
      message: "task not exist"
    });
  }

  res.send({
    success: true,
    records: task
  });
});

// add Task
app.post("/api/task", (req, res) => {
  const { title, desc } = req.body;
  if (!title || !desc) {
    return res.send({ success: false, message: "All fields are required" });
  }

  taskList.push({ id: crypto.randomUUID(), title, desc });

  res.send({
    success: true,
    message: "task added"
  });
});

// delete Task
app.delete("/api/task/:taskId", (req, res) => {
  const { taskId } = req.params;
  const taskExist = taskList.find(ele => ele.id === taskId);
  if (!taskExist) {
    return res.send({
      success: false,
      message: "task not exist"
    });
  }
  const filterData = taskList.filter(ele => ele.id !== taskId);
  taskList = filterData;

  res.send({
    success: true,
    message: "task has been deleted"
  });
});

// update Task
app.put("/api/task/:taskId", (req, res) => {
  const { taskId } = req.params;
  const { title, desc } = req.body;

  const index = taskList.findIndex(ele => ele.id === taskId);
  if (index === -1) {
    return res.send({
      success: false,
      message: "task not exist"
    });
  }

  taskList[index] = { taskId, title, desc };

  res.send({
    success: true,
    message: "task updated"
  });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));