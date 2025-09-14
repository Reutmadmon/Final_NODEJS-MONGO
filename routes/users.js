const express = require("express");
const bcrypt = require("bcrypt");
const { validUser,UserModel,validLogin,createToken } = require("../models/userModel");
const router = express.Router();


router.post("/", async (req, res) => {
  const validBody = validUser(req.body);
  if (validBody.error) {
    return res.status(400).json(validBody.error.details);
  }
  try{
    const user = new UserModel(req.body);
    user.password = await bcrypt.hash(user.password,10);
    await user.save();

    user.password = "******";
    res.status(201).json(user);
  }
   catch(err){

    if(err.code == 11000){
      return res.status(400).json({code:11000,err:"Email already in system"});
    }
    console.log(err);
    res.status(502).json({err,msg:"There error , try again later"}) 
  }
})

router.post("/login",async(req,res) => {
  const validBody = validLogin(req.body);
  if (validBody.error) {
    return res.status(400).json(validBody.error.details);
  }
  try{

    const user = await UserModel.findOne({email:req.body.email})

    if(!user){
      return res.status(401).json({err:"email not found..."})
    }


    const passValid = await bcrypt.compare(req.body.password,user.password)
    if(!passValid){
      return res.status(401).json({err:"password not match..."})
    }

    const token = createToken(user._id, user.role)
    res.json({token})
  }
  catch(err){
    console.log(err);
    res.status(502).json({err,msg:"There error , try again later"})
    
  }
})

module.exports = router;