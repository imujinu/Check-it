"use server";

import { PrismaClient } from "@prisma/client";
import { time } from "console";
interface SubTask{
    title:string
}
interface TodoInput{
    date : string,
    time: string,
    title: string,
    category : string,
    subTasks : SubTask[]; 
}
const prisma = new PrismaClient;

export async function createTodo(formData:TodoInput){
    try{
        const newTodo = await prisma.todo.createTodo({
            data : {
                date : formData.date,
                time : formData. time,
                title : formData.title,
                category : formData.category, 
                subTasks : {
                    create : formData.subTasks,
                },
            }, include : {
                subTasks : true,
            },
        });
        return { success : true, data : newTodo};
    }catch(error){
        console.error("저장 중 에러" , error);
        return { success : false, error : "DB 저장에 실패했습니다."}
    }
     // 1. DB에 Todo 저장
   8   // 2. 관련 SubTasks 저장w
}