const express = require("express")
const connectDB = require("./db/connectdb")
const path = require('path')
const cors=require("cors")
const productRoutes = require('./routers/route')
const userRoutes = require('./routers/router')
const { error } = require("console")
const { MulterError } = require("multer")

const app = express()
app.use(express.json())
app.use(cors());
app.use(express.urlencoded({ extended: false }))

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Different prefixes to avoid conflicts;
app.use('/api/product', productRoutes);
app.use('/api/users', userRoutes);



const startServer = async () => {
    try {
        await connectDB()
        console.log("Mongodb Connected Successfuly.........")
    } catch (error) {
        console.log({ message: error.message })
    }
}
startServer()

app.get('/', (req, resp) => {
    resp.sendFile(path.join(__dirname, "views", "form.html"))
});
//Middlewar
app.use((error,req,resp,next)=>{
    if(error instanceof MulterError)
    {
        return resp.status(400).send(`Image Error : ${error.message} : ${error.code}`)
    }else if(error){
        return resp.status(500).send(`Something went wrong :${error.message}`)
    }
    next()
})
app.listen(4000, () => console.log("Server running on port 4000"))