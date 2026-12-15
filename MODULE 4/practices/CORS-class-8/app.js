import express from "express"
// import products from './product'

const app = express();
const port = 3000



app.listen(port,(error)=>{
    if(error){
        console.log(error);
    } 
        console.log(`Server is running on port ${port}`);
})