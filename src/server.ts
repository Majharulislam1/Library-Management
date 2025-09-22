import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";



let server:Server;
const PORT = 5000;

async function main() {
      try{

         await mongoose.connect('mongodb+srv://majharul2022:majharul2022@cluster0.5g7cb.mongodb.net/Library_Management?retryWrites=true&w=majority&appName=Cluster0');

         server = app.listen(PORT,()=>{
             console.log("app is running port :" , PORT);
         })
    }
    catch(error){
         console.log(error) 
    }
}


main();