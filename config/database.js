const mongoose=require('mongoose')


require("dotenv").config();
exports.connect=()=>{
    mongoose.connect(process.env.DATABASE_URL,{
       
    })
    .then(()=>{console.log("connection sucessfully")})
    .catch((err)=>{
        console.log("db error")
        console.error(err);
        process.exit(1);

    });

}