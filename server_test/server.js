const express  = require('express');
const app = express();
const morgan = require('morgan');
const bodyParser = require('body-parser');
const cors = require('cors');

// const productRoutes = require('./routes/product');
// const authRoutes = require('./routes/auth');

const { readdirSync } = require('fs');

//middlewares
app.use(morgan('dev'));
app.use(bodyParser.json());
app.use(cors());

// app.use('/api', productRoutes);
// app.use('/api', authRoutes);


//วิธี ขก การโหลด route อัตโนมัติ
readdirSync('./routes/').map((c) => app.use('/api', require('./routes/'+c)));


app.get('/api',(req ,res)=>{
    const {title, status,price} = req.body
    console.log(title, status, price);
    res.send(req.body);
});

app.post('/api',(req ,res)=>{
    const {title, status,price} = req.body
    console.log(title, status, price);
    res.send(req.body);
});

//server
app.listen(5000, 
    () => console.log('Server running on 5000'));