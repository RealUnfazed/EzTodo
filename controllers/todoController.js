const config = require("../config");
const Todo = require("../models/Todo");

module.exports = {
  getTasks: async (req, res) => {
    try {
      var getTaskslist = await Todo.find({ userId: req.session.user.uid });
      res.json(getTaskslist);
    } catch (error) {
      res.status(500).json({ error: "Something went wrong." });
    }
  },

  createTask: async (req, res) => {
    try {
      var { text } = req.body;
      var addTasks = new Todo({ userId: req.session.user.uid, text: text });
      await addTasks.save();
      res.json(addTasks);
    } catch (error) {
      res.status(500).json({ error: "Something went wrong." });
    }
  },

  deleteTask: async (req, res) => {
    try {
      var result = await Todo.findOneAndDelete({
        _id: req.params.id,
        userId: req.session.user.uid,
      });
      if (!result) {
        return res.status(404).json({ error: "Not Found" });
      }
      res.json({ message: "Deleted" });
    } catch (error) {
      res.status(500).json({ error: "Something went wrong." });
    }
  },

  deleteAllTasks: async (req, res) => {
    try {
      var result = await Todo.deleteMany({ userId: req.session.user.uid });
      if (!result) {
        return res.status(500).json({ error: "Failed" });
      }
      res.json("Done.");
    } catch (error) {
      res.status(500).json({ error: "Something went wrong." });
    }
  },
};
