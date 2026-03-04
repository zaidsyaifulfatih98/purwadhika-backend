import express from "express";
import pool from "./config/todos.config";
import { Request,Response } from "express";
import todosRouter from './routers/todos.router'

const app = express();
const PORT = 8000;

app.use(express.json());


pool.connect((err,Client,release)=>{
    if(err) console.error(`[DATABASE]: Database error: ${err?.stack}`)
        
        console.log('[DATABASE]: Database is currenty connected');
        
        release();
})
    
app.use('/todos',todosRouter)

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${8000}`);
});