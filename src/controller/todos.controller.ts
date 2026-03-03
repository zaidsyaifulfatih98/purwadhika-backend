import { Request, Response } from "express";
import {Todo} from "../types/todo.type"
import { ReadTodo,WriteTodos } from "../helper/todo.helper";

export const todosController = {
    getAll : (req:Request, res:Response)=> {
        try {
                let todos = ReadTodo()
                const{category,search, page = "1", limit = "5"} = req?.query
                const currentPage = Number(page)
                const perPage = Number(limit)

                // filter by category
                if (category && typeof category === "string" ){
                    todos = todos.filter(
                        (todo:Todo)=> todo.category.toLowerCase() === category.toLowerCase()
                        
                    )
                }

                // Search by title or description
                if (search && typeof search === 'string'){
                    const keyword = search.toLowerCase()

                    todos = todos.filter(
                        (todo:Todo) => todo.title.toLowerCase().includes(keyword) ||
                        todo.description.toLowerCase().includes(keyword)
                    )
                }

                // pagination
                const totalData = todos.length;
                const totalPage = Math.ceil(totalData/perPage)
                const startIndex = (currentPage-1)*perPage
                const endIndex = startIndex + perPage
                const paginatedData = todos.slice(startIndex,endIndex)
        
                res.status(200).json({
                    success: true,
                    meta: {
                        totalData,
                        totalPage,
                        currentPage,
                        perPage
                    },
                    data: paginatedData,
                })
            }catch {
                res.status(500).json({
                    success : false,
                    massage : "Server gagal bos"
                })
            }
    },
    getId : (req:Request, res:Response)=> {
        try{
                const todos = ReadTodo()
                const id = Number(req?.params?.id)
        
                if(isNaN(id)){
                    return res.status(400).json({
                        massage : 'Invalid ID bos'
                    })
                }
        
                const todo = todos.find((item)=> item.id === id )
                if (!todo){
                    return res.status(400).json({
                        massage : "Data is invalid"
                    })
                }
        
                res.status(200).json({
                    success : true,
                    data : todos,
                    
                })
        
            }catch{
                res.status(500).json({
                    success : false,
                    massage : "Server gagal bos"
                })
            }

    },
    Create : (req:Request, res:Response)=> {
        try{
                const {title, description, category} = req?.body
        
                const todos = ReadTodo()
        
                const NewTodo: Todo = {
                    id : todos.length ? todos[todos.length-1].id+1 : 1,
                    title : title,
                    description : description,
                    category : category,
                    isCompleted : false,
                    createdAt: new Date().toISOString(),
                    updatedAt: null,
                }
        
                todos.push(NewTodo)
                WriteTodos(todos)
        
                res.status(200).json({
                    success : true,
                    data : todos
                })
        
        
            }catch{
                res.status(500).json ({
                    success : false,
                    massage : "create error"
                })
            }

    },
     Update: (req:Request, res:Response)=> {
        try {
        const todos = ReadTodo();
        const id = Number(req?.params?.id);

        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                massage: "Invalid ID bos",
            });
        }

        const todoIndex = todos.findIndex((item) => item.id === id);

        if (todoIndex === -1) {
            return res.status(404).json({
                success: false,
                massage: "todo is not found",
            });
        }

        const { title, description, category, isCompleted } = req.body as Partial<Todo>;

        const updatedTodo: Todo = {
            ...todos[todoIndex],
            title : title ?? todos [todoIndex].title,
            description : description ?? todos[todoIndex].description,
            category: category ?? todos[todoIndex].category,
            isCompleted : isCompleted ?? todos[todoIndex].isCompleted,
            updatedAt: new Date().toISOString(),
        };

        todos[todoIndex] = updatedTodo;
        WriteTodos(todos);

        return res.status(200).json({
            success: true,
            massage: "todo updated",
            data: updatedTodo,
        });
    } catch {
        return res.status(500).json({
            success: false,
            massage: "update error",
        });
    }
    },
     Delete: (req:Request, res:Response)=> {
         try { 
        const todos = ReadTodo()
        const id = Number(req?.params?.id)

        const todoExist = todos?.find((item :any)=> item.id === id )

        if (!todoExist){
            return res.status(404).json({
                massage : "todo is not found"
            })
        }

        const NewTodo = todos.filter((item : any)=> item.id !== id)
        

        WriteTodos(NewTodo)

        res.status(200).json({
            success : true,
            data : NewTodo,
        })


    }catch{
        res.status(404).json({
            massage : "gagal delete bos",
        })
    }
    },


}