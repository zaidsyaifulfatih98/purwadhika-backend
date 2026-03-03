import express from "express";
import todosRouter from './routers/todos.router'

const app = express();
const PORT = 8000;

app.use(express.json());

app.use('/todos',todosRouter)

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${8000}`);
});