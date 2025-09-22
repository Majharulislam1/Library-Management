import express, { Application, Request, Response } from 'express'
import { Book_Routes } from './app/Routes/routes';
import cors from 'cors';

const app:Application = express();


app.use(express.json());
app.use(cors());

app.use('/',Book_Routes);



app.get('/',(req:Request,res:Response)=>{
     res.send("Library management website");
})




export default app;