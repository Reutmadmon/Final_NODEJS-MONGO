const express = require("express");
const { ToyModel, validateToy } = require("../models/toyModel");
const { auth } = require("../middlewares/auth");
const router = express.Router();

//routes 1,2,3
router.get("/",async(req,res) => {
  try{
    const pairPage = 10;
    const page = req.query.page ? req.query.page - 1 : 0;
    const quaryS = req.query.s;
    const category  = req.query.category;
    const searchExp = new RegExp(quaryS, "i");
    let filter = {};

    if(quaryS){
        filter.$or = [{ name: searchExp },{ info: searchExp }];
    }
    if(category){
        filter.category = category;
    }
    const data = await ToyModel.find(filter)
    .limit(pairPage)
    .skip(page*pairPage);
    res.json(data);
    
  }
  catch(err){
    console.log(err);
    res.status(502).json({err,msg:"There error , try again later"})
  }
})

//route 4
router.post("/",auth,async(req,res) => {
  const validBody = validateToy(req.body);
  if(validBody.error){
    return res.status(400).json(validBody.error.details)
  }

  try{
    const toy = new ToyModel(req.body);
    toy.user_id = req.tokenData._id
    await toy.save();
    res.status(201).json(toy)
  }
  catch(err){
    console.log(err);
    res.status(502).json({err,msg:"There error , try again later"})
  }
})

//route 5
router.put("/:id",auth, async(req,res) => {
  const validBody = validateToy(req.body);
  if(validBody.error){
    return res.status(400).json(validBody.error.details)
  }
  try{
    let data;
    const id = req.params.id
    if (req.tokenData.role == "admin"){
        data = await ToyModel.updateOne({_id:id},req.body)
    }else{
        data = await ToyModel.updateOne({_id:id, user_id:req.tokenData._id},req.body)
    }
    
    res.json(data);
  }
  catch(err){
    console.log(err);
    res.status(502).json({err,msg:"There error , try again later"})
  }
})

//route 6
router.delete("/:id",auth, async(req,res) => {
  try{
    let data;
    const id = req.params.id
    if (req.tokenData.role == "admin"){
        data = await ToyModel.deleteOne({_id:id})
    }else{
        data = await ToyModel.deleteOne({_id:id, user_id:req.tokenData._id})
    }
    res.json(data);
  }
  catch(err){
    console.log(err);
    res.status(502).json({err,msg:"There error , try again later"})
  }
})

//route 7
router.get("/count", async(req,res) => {
    try{
        const count = await ToyModel.countDocuments({})
        res.json({count});
    } catch(err){
    console.log(err);
    res.status(502).json({err,msg:"There error , try again later"})
  }
})

// route 8
router.get("/prices",async(req,res) => {
    try{
        const max = req.query.max || 9999;
        const min = req.query.min || 0;
        const pairPage = 10;
        const page = req.query.page ? req.query.page - 1 : 0;
        const data = await ToyModel
        .find({price:{$gte:min, $lte:max}})
        .limit(10)
        .skip(pairPage*page)
        res.json(data);
    } catch(err){
    console.log(err);
    res.status(502).json({err,msg:"There error , try again later"})
  }
})

// route 9
router.get("/single/:id",async(req,res) => {
    try{
        const id = req.params.id
        const data = await ToyModel.findOne({_id:id})
        res.json(data); // null if not found
    } catch(err){
    console.log(err);
    res.status(502).json({err,msg:"There error , try again later"})
  }
})


module.exports = router;