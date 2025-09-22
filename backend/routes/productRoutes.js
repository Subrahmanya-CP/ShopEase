const express=require('express');
const{addProduct,getProducts,updateProduct,deleteProduct}=require("../controllers/productController");
const authMiddleware=require("../middleware/authMiddleware");
const adminMidlleware=require("../middleware/adminMiddleware");

const router=express.Router();

//add product
router.post('/addProduct',authMiddleware,adminMidlleware,addProduct);

//display product

router.get('/getproducts',getProducts);

//update product

router.put('/updateProduct/:id',updateProduct);

//delete product

router.delete("/deleteProduct/:id",deleteProduct);

module.exports=router;