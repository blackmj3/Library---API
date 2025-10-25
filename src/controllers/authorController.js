const authors = require('../models/authorModel');
const serverError  = require('../utils/responseHandler');

class AuthorController {

    getAllAuthors = (req,res)=>{
        try {
            return res.status(200).json(authors);

        } catch (error) {
            return serverError(res, error);
        }
    }

    getAuthorById = (req,res)=>{
        try {
            return res.status(200).json({
                message: 'Author fetched successfully',
                data: req.item,
            });

        } catch (error) {
            return serverError(res, error);
        }
    }

    createAuthor = (req,res)=>{
        try {
            const {name, birthYear} = req.body;

            if(!name || !birthYear)
                return res.status(400).json({message: 'All fields are required'})

            const newAuthor = {
                id: Date.now(),
                name,
                birthYear
            }
            authors.push(newAuthor);

            return res.status(201).json({
                message: 'Author created successfully',
                data: newAuthor
            });

        } catch (error) {
            return serverError(res, error);
        }
    }

    updateAuthor = (req,res)=>{
        try {
            const update = req.body;
            Object.assign(req.item, update);

            return res.status(200).json({
                message: 'Author updated successfully',
                data: req.item
            });

        } catch (error) {
            return serverError(res, error);
        }
    }

    deleteAuthorById = (req,res)=>{
        try {
            const index = authors.findIndex(a => a.id == req.item.id);
            authors.splice(index, 1);

            return res.status(200).json({
                message: 'Author deleted successfully',
                data: authors
            });

        } catch (error) {
            return serverError(res, error);
        }
    }

    deleteAllAuthors = (req,res)=>{
        try {
            authors.length = 0;
            return res.status(200).json({
                message: 'All authors have been deleted',
                data: authors
            });

        } catch (error) {
            return serverError(res, error);
        }
    }
}

module.exports = new AuthorController();
