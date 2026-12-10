import express from "express"
// import products from './product'

const app = express();
const port = 3000

// app.get('/' ,(req , res)=> {
//     res.send("hello");
// })
// app.get('/products',(req,res)=>{
//     res.json(products)
// })
// console.log(app);
// app.use('/hello', (req, res) => {
//     res.send('Hello World!');
// });

// app.use('/test', (req, res) => {
//     res.send('This is test route');
// });

// app.get('/products', (req, res) => {
//     res.send('Products');
// });


// app.use(express.json())

// app.use('/',(req,res)=>{
//     res.send("hello");
// })
// app.use('/products',(req,res)=>{
//     res.send("products");
// })


app.use('/hello/245', (req, res) => {
 res.send('Hello World 245 !');
});
app.use('/hello/245/678', (req, res) => {
 res.send('Hello World 245 / 678 !');
});
app.use('/hello/123', (req, res) => {
 res.send('Hello World 123 !');
});
app.use('/hello', (req, res) => {
 res.send('Hello World !');
});
app.use('/', (req, res) => {
 res.send('This is the home route'); // last: it matches every path
});


app.listen(port,(error)=>{
    if(error){
        console.log(error);
    } 
        console.log(`Server is running on port ${port}`);
})