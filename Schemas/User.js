const mongoose=require('mongoose')
const bcrypt = require('bcryptjs');
const userSchema=new mongoose.Schema({
    Name:{
        type:String,
        required:true
    },
    Email:{
        type:String,
        required:true,
        unique:true
    },
    Password:{
        type:String,
        required:true
    }
})

//password hashing before save

userSchema.pre('save', async function(next){
    if(!this.isModified('Password'))return next();
    this.Password = await bcrypt.hash(this.Password,10);
    next()
})

module.exports=mongoose.model("User",userSchema)