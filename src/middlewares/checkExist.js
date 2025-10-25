const books = require('../models/bookModel');
const authors = require('../models/authorModel'); // تأكد من استدعاء الموديل

const checkExist = (model) => {
  return (req, res, next) => {
    try {
        const id = Number(req.params.id); // حول ID إلى رقم
        let item;

        if (model === 'book') {
            item = books.find(b => b.id === id);
        } 
        if (model === 'author') {
            item = authors.find(a => a.id == id);
        }

        if (!item) {
            return res.status(404).json({
                message: `${model} with id ${id} not found`,
                data: null,
            });
        }

        req.item = item;
        next();
      
    } catch (error) {
        return res.status(500).json({ message: 'Server Error' });
    }
  }
}

module.exports = checkExist;
