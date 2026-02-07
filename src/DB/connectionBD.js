import mongoose from "mongoose";

const checkConnectionDB = async() =>{
    await mongoose.connect("mongodb://127.0.0.1:27017/mongoose")
    .then(()=>{
        console.log("connected to database successfully")})
    .catch((err)=>{
        console.log("error connecting to database", err)    

    })
}

export default checkConnectionDB