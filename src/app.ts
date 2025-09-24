import express, { Application, NextFunction, Request, Response } from 'express'
import { Book_Routes, Borrow_Routes } from './app/Routes/routes';
import cors from 'cors';

const app:Application = express();


app.use(express.json());
app.use(cors());

app.use('/api',Book_Routes);
app.use('/api',Borrow_Routes);

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON format in request body",
      error: err.message,
    });
  }
  next(err);
});

app.get('/',(req:Request,res:Response)=>{
     res.status(200).json({
       "message" : "successfully Library Management Backend Running"
     });
})




export default app;