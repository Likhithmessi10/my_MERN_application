import Task from "../models/Task.js";


// CREATE
export const createTask = async (req, res) => {
  const task = await Task.create({
    ...req.body,
    user: req.user,
  });

  res.status(201).json(task);
};


// GET ALL (with search)
export const getTasks = async (req, res) => {
  const { search } = req.query;

  const filter = {
    user: req.user,
    title: { $regex: search || "", $options: "i" },
  };

  const tasks = await Task.find(filter);
  res.json(tasks);
};


// GET ONE
export const getTask = async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    user: req.user,
  });

  res.json(task);
};


// UPDATE
export const updateTask = async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user },
    req.body,
    { new: true }
  );

  res.json(task);
};


// DELETE
export const deleteTask = async (req, res) => {
  await Task.findOneAndDelete({
    _id: req.params.id,
    user: req.user,
  });

  res.json({ message: "Task deleted" });
};