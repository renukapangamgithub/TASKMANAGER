const express = require('express')
const { body } = require('express-validator')
const { getTasks, createTask, updateTask, deleteTask } = require('../controllers/taskController')
const { protect } = require('../middleware/auth')

const router = express.Router()

router.use(protect)

router.get('/', getTasks)

router.post('/', [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 100 }),
  body('status').optional().isIn(['Pending', 'In Progress', 'Completed']),
  body('priority').optional().isIn(['Low', 'Medium', 'High'])
], createTask)

router.put('/:id', [
  body('title').optional().trim().notEmpty().isLength({ max: 100 }),
  body('status').optional().isIn(['Pending', 'In Progress', 'Completed']),
  body('priority').optional().isIn(['Low', 'Medium', 'High'])
], updateTask)

router.delete('/:id', deleteTask)

module.exports = router