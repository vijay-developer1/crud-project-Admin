const mongoose = require('mongoose')
const connectDB = async () => {
    try {
        mongoose.connect('mongodb+srv://vijay:vijay@cluster0.4cdbbqk.mongodb.net/Admins')
        console.log("Connect Successfuly...")
    } catch (error) {
        console.log(error.message)
    }
}
module.exports = connectDB

// mongodb+srv://vijay:<db_password>@cluster0.4cdbbqk.mongodb.net/?appName=Cluster0