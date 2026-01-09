/**
 * @fileoverview Mongoose schema and model definition for Todo items.
 * @module models/todo
 */

const mongoose = require('mongoose')

/**
 * Schema representing a Todo item.
 *
 * @typedef {Object} Todo
 * @property {string} title - Title of the todo item.
 * @property {string} category - Category to which the todo item belongs.
 * @property {string} [details] - Optional detailed description of the todo item.
 */

/**
 * Mongoose schema for Todo documents.
 * 
 * @type {mongoose.Schema<Todo>}
 */
const todoSchema = new mongoose.Schema(
    {
        title : {
            type: String,
            required: true,
        },
        category : {
            type: String,
            required: true,
        },
        details : {
            type: String,
            required: false,
        }
    }
)

/**
 * Mongoose model for Todo.
 *
 * @type {mongoose.Model<Todo>}
 */
const todo = mongoose.model('todo', todoSchema)
module.exports = todo