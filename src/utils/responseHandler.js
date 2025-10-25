const serverError = (res, error) => {
  return res.status(500).json({ message: 'Server Error' });
};

module.exports = serverError;