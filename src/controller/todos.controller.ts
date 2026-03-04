import { Request, Response } from "express";
import pool from "../config/todos.config";


export const todosController = {
    getAll : async(req:Request, res:Response)=> {
        try{
            const result = await pool.query("SELECT * FROM todos;")
            const todos = result.rows;

            res.status(200).send(todos)
        }catch (err){
            res.status(500).send(err)
        }

    },
    getId : async(req:Request, res:Response)=> {
        try{
            const id = Number(req.params.id);

            if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                message: "ID tidak valid",
            });
            }

            // Cek id
            const checkQuery = "SELECT * FROM todos WHERE id = $1;";
            const checkResult = await pool.query(checkQuery, [id]);

            if (checkResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Todo tidak ditemukan",
            });
            } else{
                return res.status(200).json({
                success: true,
                message: "Todo ditemukan",
                data: checkResult.rows[0]
                }) 
            }
        

        } catch(err){
            return res.status(500).json({
            success: false,
            message: "Gagal menampikan todo",
            error: err,
            })

  }
    },
    Create : async(req:Request, res:Response)=> {
        try {
    const { title, description, category } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: "title, description, dan category wajib diisi",
      });
    }

    const insertQuery = `
      INSERT INTO todos (title, description, category)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;

    const values = [title, description, category];
    const result = await pool.query(insertQuery, values);

    return res.status(201).json({
      success: true,
      message: "Todo berhasil dibuat",
      data: result.rows[0],
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Gagal membuat todo",
      error: err,
    });
  }

    },
     Update: async(req:Request, res:Response)=> {
        try {
            const id = Number(req.params.id);

            if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                message: "ID tidak valid",
            });
            }

            const { title, description, category, isCompleted } = req.body;

            // id
            const checkQuery = "SELECT * FROM todos WHERE id = $1;";
            const checkResult = await pool.query(checkQuery, [id]);

            if (checkResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Todo tidak ditemukan",
            });
            }

            const existingTodo = checkResult.rows[0];

            
            const updateQuery = `
            UPDATE todos 
            SET title = $1, 
                description = $2, 
                category = $3,
                iscompleted = $4
            WHERE id = $5
            RETURNING *;
            `;

            const values = [
            title ?? existingTodo.title,
            description ?? existingTodo.description,
            category ?? existingTodo.category,
            isCompleted !== undefined ? isCompleted : existingTodo.iscompleted,
            id,
            ];

            const result = await pool.query(updateQuery, values);

            return res.status(200).json({
            success: true,
            message: "Todo berhasil diupdate",
            data: result.rows[0],
            });
        } catch (err) {
            return res.status(500).json({
            success: false,
            message: "Gagal mengupdate todo",
            error: err,
            });
        }
    },
     Delete: async (req:Request, res:Response)=> {
    try {
        const id = Number(req.params.id);

        if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID tidak valid",
        });
        }

        // Cek id
        const checkQuery = "SELECT * FROM todos WHERE id = $1;";
        const checkResult = await pool.query(checkQuery, [id]);

        if (checkResult.rows.length === 0) {
        return res.status(404).json({
            success: false,
            message: "Todo tidak ditemukan",
        });
        }

        const deleteQuery = "DELETE FROM todos WHERE id = $1 RETURNING *;";
        const result = await pool.query(deleteQuery, [id]);

        return res.status(200).json({
        success: true,
        message: "Todo berhasil dihapus",
        data: result.rows[0],
        });
    } catch (err) {
        return res.status(500).json({
        success: false,
        message: "Gagal menghapus todo",
        error: err,
        });
    }
        }
};