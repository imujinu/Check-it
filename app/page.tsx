"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import Sidebar from "@/app/components/Sidebar";
import CalendarView from "@/app/components/CalendarView";
import RightPanel from "@/app/components/RightPanel";
import TodoModal from "@/app/components/TodoModal";

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}
export interface Todo {
  id: string;
  date: string;
  time: string;
  title: string;
  category: string;
  subTasks: SubTask[];
  note: string;
}

export default function Home() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleSubTask = (todoId: string, subTaskId: string) => {
    setTodos((prevTodos) => {
      const updated = prevTodos.map((todo) => {
        // 1. 클릭한 ID와 일치하는 일정을 찾음
        if (todo.id === todoId) {
          return {
            ...todo,
            // 2. 그 일정 내부의 하위 목표 중 클릭한 ID를 찾아 반전(!)
            subTasks: todo.subTasks.map((st) =>
              st.id === subTaskId ? { ...st, completed: !st.completed } : st,
            ),
          };
        }
        return todo;
      });

      // 3. 변경된 데이터를 로컬 스토리지에 저장 (새로고침 유지)
      localStorage.setItem("aura-todos", JSON.stringify(updated));
      return updated;
    });
  };

  // 로컬 스토리지에서 데이터 불러오기
  useEffect(() => {
    const saved = localStorage.getItem("aura-todos");
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  // 데이터 저장하기
  const saveTodo = (newTodo: Todo) => {
    const updated = [...todos, newTodo];
    setTodos(updated);
    localStorage.setItem("aura-todos", JSON.stringify(updated));
  };

  const dateKey = format(selectedDate, "yyyy-MM-dd");
  const dailyTodos = todos.filter((t) => t.date === dateKey);

  return (
    <main className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar />
      <CalendarView
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        todos={todos}
      />
      <RightPanel
        selectedDate={selectedDate}
        dailyTodos={dailyTodos}
        onOpenModal={() => setIsModalOpen(true)}
        setTodos={setTodos}
        onToggleSubTask={toggleSubTask} // 👈 새로 추가!
      />
      <TodoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={saveTodo}
        selectedDate={dateKey}
      />
    </main>
  );
}
