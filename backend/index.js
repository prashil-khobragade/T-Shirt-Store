

const express = require("express");
const app = express();
const port = 4000;
const mongoose = require ("mongoose");
const jwt = require ("jsonwebtoken");
const multer = require("multer");
const path = require ("path");
const cors = require("cors"); 
const { error } = require("console");
const { type } = require("os");



app.use(express.json());
app.use(cors());

mongoose.connect("mongodb+srv://prashilkhbd_db_user:ns1124p05@cluster0.mji3cmi.mongodb.net/T-shirt_store")
// mongodb+srv://prashilkhbd_db_user:<db_password>@cluster0.mji3cmi.mongodb.net/

.then(() => console.log("MongoDB Connected to t-shirt store"))
.catch(err => console.error("MongoDB Error:", err));

// api creation

app.get("/",(req,res)=>{
    res.send("express app is running")
})


//image storage engine

const storage = multer.diskStorage({
    destination: './upload/images',
    filename:(req,file,cb)=>{
     return cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
    }
})

const upload = multer({storage:storage})



// creating upload endpoint for images


app.use('/images',express.static('upload/images'))

app.post("/upload",upload.single('product'),(req,res)=>{
    res.json({
        success:1,
        image_url:`http://localhost:${port}/images/${req.file.filename}`
    })
})

//schema for Creating products

const Product = mongoose.model("Product",{
    id:{
        type: Number,
        required:true,
    },
    name:{
        type:String,
        required:true,
    },
    image:{
        type:String,
        required:true,
    },
    category:{
        type:String,
        required:true,
    },
    new_price:{
        type: Number,
        required:true,
    },
    old_price:{
         type: Number,
        required:true,
    },
    date:{
        type:Date,
        default:Date.now,
    },
    available:{
        type:Boolean,
        default:true,
    },
})
app.post('/addproduct',async(req,res)=>{
    let products = await Product.find({});
    let id;
    if(products.length>0)
        {
        let last_product_array = products.slice(-1);
    let last_product = last_product_array[0];
    id = last_product.id+1;
    }
    else{
        id=1;
    }
    const product = new Product({
        id:id,
        name:req.body.name,
        image:req.body.image,
        category:req.body.category,
        new_price:req.body.new_price,
        old_price:req.body.old_price, 
    })
    console.log(product);
    await product.save();    // to save in database
    console.log("saved");
    res.json({
        success:true,
        name:req.body.name,
    })
})

app.post('/removeproduct',async(req,res)=>{
    await Product.findOneAndDelete({id:req.body.id});
    console.log("removed");
    res.json({
        success:true,
        name:req.body.name
    })
})

//Creating API for getting all products

app.get('/allproducts',async(req,res)=>{
    let products = await Product.find({});
    console.log("all Products fetched");
    res.send(products);
})

// Schema creating for user model

const User = mongoose.model('users',{
    name:{
        type:String,
    },
    email:{
        type:String,
        unique:true,
    },
    password:{
        type:String,
    },
    cartData:{
        type:Object,
    },
    date:{
        type:Date,
        default:Date.now,
    }
})

// Creating endpoint for registering the user

app.post('/Signup',async (req,res)=>{
    
    let check = await user.findOne({email:req.body.email});
    if (check){
        return res.status(400).json({success:false,error:"existing user found with same email address"})
    }
    let cart ={}
    for(let i = 0; i < 300; i++){
        cart[i]=0;
    }
    const user = new User({
        name:req.body.username ,
        email:req.body.email,
        password:req.body.password,
        cartData:cart,
    })
    await user.save();
      
    const data = {
        user :{
            id:user.id
        }
    }
    const token = jwt.sign(data,'secret_ecom');
    res.json({success:true,token})
})


 app.listen(port,(error)=>{
    if(!error){
        console.log("Server Running on Port " +port)
    }
    else{
        console.log("error:"+error);
    }
 })