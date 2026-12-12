
const Task = require("../models/Task");
const Project = require("../models/Project");

// @desc Create a task
// @route POST /api/tasks
// @access Private

const createTask = async (req, res) => {
  try {
    const { title, description, dueDate, priority, status, project } = req.body || {};

    if (typeof title !== "string" || !title.trim() || !project) {
      return res.status(400).json({
        success: false,
        message: "Task title and project are required",
      });
    }

    const existingProject = await Project.findOne({
      _id: project,
      user: req.user._id,
    });

    if (!existingProject) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description,
      dueDate: dueDate || null,
      priority,
      status,
      project: existingProject._id,
      user: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      task,
    });

  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Create task error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while creating task",
    });
  }
};


// @desc Get all tasks of logged-in user
// @route GET /api/tasks
// @access Private

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user._id,
    })
      .populate("project", "name")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });

  } catch (error) {
    console.error("Get tasks error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching tasks",
    });
  }
};


// @desc Get a single task
// @route GET /api/tasks/:id
// @access Private

const getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate("project", "name");

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      task,
    });

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    console.error("Get task error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching task",
    });
  }
};


// @desc Update a task
// @route PUT /api/tasks/:id
// @access Private

const updateTask = async (req, res) => {
  try {
    const { title, description, dueDate, priority, status } = req.body || {};

    const updates = {};

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Task title cannot be empty",
        });
      }
      updates.title = title.trim();
    }

    if (description !== undefined) updates.description = description;
    if (dueDate !== undefined) updates.dueDate = dueDate || null;
    if (priority !== undefined) updates.priority = priority;
    if (status !== undefined) updates.status = status;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one field to update",
      });
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id,
      },
      updates,
      {
        returnDocument: "after",
        runValidators: true,
      }
    ).populate("project", "name");

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task,
    });

  } catch (error) {
    if (error.name === "CastError" || error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Update task error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while updating task",
    });
  }
};


// @desc Delete a task
// @route DELETE /api/tasks/:id
// @access Private

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }

    console.error("Delete task error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while deleting task",
    });
  }
};


module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
