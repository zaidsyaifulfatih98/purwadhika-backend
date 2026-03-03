import { Router } from "express";
import { todosController } from "../controller/todos.controller";

const router = Router();

router.get('/',todosController.getAll)
router.get('/:id',todosController.getId)
router.post('/',todosController.Create)
router.put('/:id',todosController.Update)
router.delete('/:id',todosController.Delete)

export default router;