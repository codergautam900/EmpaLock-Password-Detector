const mongoose = require("mongoose")

const schema = new mongoose.Schema({
passwordLength:Number,
score:Number,
pattern:String,
created:{type:Date,default:Date.now}
})

module.exports = mongoose.model("PasswordLog",schema)