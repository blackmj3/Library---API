const express = require('express');
const app = express();

const morgan = require('morgan');
const {PORT} = require('./src/config/serverConfig');

app.use(express.json());
app.use(morgan('dev'))

app.use('/api/v1/book' , require('./src/routes/bookRoutes'))
app.use('/api/v1/author' , require('./src/routes/authorRoutes'))



app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})