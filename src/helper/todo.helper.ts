import path from 'path';
import { Todo } from '../types/todo.type';
import fs from "fs";

const dataPath = path.join(__dirname, '../db/todos.json');
export function ReadTodo(): Todo[]{
    try {
        const data = fs.readFileSync(dataPath, 'utf8')
        return JSON.parse(data); 
    } catch (error){
        throw new Error ("failed to read data file")
    }

}

export function WriteTodos(todos : Todo[]){
    try {
        fs.writeFileSync(dataPath, JSON.stringify(todos,null,2))
        
    } catch (error){
        throw new Error ("failed to write data file")
    }

}

