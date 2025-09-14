const mongoose = require("mongoose");
const Joi = require("joi");
const jwt = require("jsonwebtoken")

const schema = new mongoose.Schema({
  name:String,
  email:String,
  password:String,
  role:{
    type:String, default: "user"
  }
},{timestamps:true})

exports.UserModel = mongoose.model("users",schema)

exports.createToken = (user_id,role) => {
  const token = jwt.sign({_id:user_id, role},process.env.TOKEN_KEY,{expiresIn:"600mins"})
  return token;
}

exports.validUser = (_reqBody) => {
  const JoiSchema = Joi.object({
    name:Joi.string().min(2).max(100).required(),
    email:Joi.string().min(2).max(100).email().required(),
    password:Joi.string().min(2).max(100).required()
  })

  return JoiSchema.validate(_reqBody);
}


exports.validLogin = (_reqBody) => {
  const JoiSchema = Joi.object({
    email:Joi.string().min(2).max(100).email().required(),
    password:Joi.string().min(2).max(100).required()
  })

  return JoiSchema.validate(_reqBody);
}