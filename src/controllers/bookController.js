const books = require('../models/bookModel');
const serverError  = require('../utils/responseHandler');

class BookController {

    getAllBooks = (req,res)=>{
        try {
            return res.status(200).json(books);
            
        } catch (error) {
            return serverError(res, error);
        }
    }

    getBookById = (req,res)=>{
        try {
            return res.status(200).json({
                message: 'Book fetched successfully',
                data: req.item,
            });
            
        } catch (error) {
            return serverError(res, error);
        }
    }

    createBook = (req,res)=>{
        try {
            const {title,authorId,publishedYear,genre} = req.body;
            
            if(!title || !authorId || !publishedYear || !genre)
                return res.status(400).json({message : `all data shouldn't be empty`})

            const newBook = {
                id:Date.now(),
                title : title,
                authorId : authorId,
                publishedYear : publishedYear,
                genre : genre
            }
            books.push(newBook);
        
            return res.status(201).json({
                message: 'Book created successfully',
                data: newBook
            });

        } catch (error) {
            return serverError(res, error);
        }
    }

    updateBook = (req,res)=>{
        try {
            const update = req.body;
            Object.assign(req.item,update);

            return res.status(200).json({
                message: 'Book updated successfully',
                data: req.item
            });
            
        } catch (error) {
            return serverError(res, error);
        }
    }

    deleteBookById = (req,res)=>{
        try {
            const index = books.findIndex(b => b.id == req.item.id);
            books.splice(index, 1);

            return res.status(200).json({
                message : 'Book deleted successfully',
                data : books
            });

        } catch (error) {
            return serverError(res, error);
        }
    }

    deleteAllBooks = (req,res)=>{
        try {
            books.length = 0;
            return res.status(200).json({
                message: 'All books have been deleted',
                data: books
            });

        } catch (error) {
            return serverError(res, error);
        }
    }
}

module.exports = new BookController();