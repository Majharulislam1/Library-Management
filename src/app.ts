import express, { Application, Request, Response } from 'express'


const app:Application = express();


app.get('/',(req:Request,res:Response)=>{
     res.send("Library management website");
})



export default app;