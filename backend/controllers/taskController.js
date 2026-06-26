const { validationResult } = require('express-validator')
const Task = require('../models/Task')

exports.getTasks = async (req, res) => {
  try {
    const { status, priority, search } = req.query
    const filter = { user: req.user._id }

    if (status && status !== 'All') filter.status = status
    if (priority && priority !== 'All') filter.priority = priority
    if (search) filter.title = { $regex: search, $options: 'i' }

    const tasks = await Task.find(filter).sort({ createdAt: -1 })

    const stats = await Task.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ])

    res.json({ tasks, stats })
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch tasks', error: error.message })
  }
}

exports.createTask = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg })

    const { title, description, status, priority, dueDate } = req.body

    const task = await Task.create({
      title, description, status, priority, dueDate,
      user: req.user._id
    })

    res.status(201).json({ task })
  } catch (error) {
    res.status(500).json({ message: 'Failed to create task', error: error.message })
  }
}

exports.updateTask = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg })

    const task = await Task.findOne({ _id: req.params.id, user: req.user._id })
    if (!task) return res.status(404).json({ message: 'Task not found' })

    const { title, description, status, priority, dueDate } = req.body

    if (title !== undefined) task.title = title
    if (description !== undefined) task.description = description
    if (status !== undefined) task.status = status
    if (priority !== undefined) task.priority = priority
    if (dueDate !== undefined) task.dueDate = dueDate

    await task.save()
    res.json({ task })
  } catch (error) {
    res.status(500).json({ message: 'Failed to update task', error: error.message })
  }
}

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id })
    if (!task) return res.status(404).json({ message: 'Task not found' })

    res.json({ message: 'Task deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete task', error: error.message })
  }
}