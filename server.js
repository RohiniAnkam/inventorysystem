const express=require("express");
const app=express();
const productRouter=require('./src/views/productroute')
app.use(express.json());

const port=3000;

app.get('/',(req,res)=>{
    res.end("Inventory management system")
})

app.use('/product',productRouter);
app.listen(port,()=>console.log("Server running in ",port))