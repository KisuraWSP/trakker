const todo = require('../models/todo')

/**
 * @description Creates a new ToDo item into database
 * @param {Request} req 
 * @param {Response} res 
 * @param {NextFunction} next 
 * @returns {Promise<void>}
 */
module.exports.createTodoController = async (req, res, next) => {
  try {
    const {
      title,
      category,
      details,
    } = req.body

    const todoItem = new todo({
        title,
        category,
        details,
    })

    await todoItem.save()

    res.status(201).json({ message: 'Todo Item created successfully', todoItem })
  } catch (error) {
    next(error)
  }
}

/**
 * @description Fetches all ToDo items from database
 * @param {Response} req 
 * @param {Request} res 
 * @param {NextFunction} next 
 * @returns {Promise<void>}
 */
module.exports.getAllTodosController = async (req, res, next) => {
  try {
    const todoItem = await todo.find()

    res.status(200).json({ todoItem })
  } catch (error) {
    next(error)
  }
}

