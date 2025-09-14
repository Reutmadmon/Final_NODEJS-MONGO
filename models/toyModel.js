const mongoose = require("mongoose");
const Joi = require("joi");


const schema = new mongoose.Schema({
    name:String,
    info:String,
    category:String,
    img_url:String,
    price:Number,
    user_id:String
},{timestamps:true})

exports.ToyModel = mongoose.model("toys",schema)

exports.validateToy = (_reqBody) => {
  let joiSchema = Joi.object({
    name: Joi.string().min(2).max(400).required(),
    info: Joi.string().min(2).max(400).required(),
    category: Joi.string().min(2).max(150).required(),
    img_url: Joi.string().min(2).max(400).allow(null,""),
    price: Joi.number().min(2).max(9999).required(),
  })
  return joiSchema.validate(_reqBody)
}

