"use client";

import { useState } from "react";
import { Todo, SubTask } from "@/app/page";

interface TodoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (todo: Todo) => void;
  selectedDate: string;
}

export default function TodoModal({
  isOpen,
  onClose,
  onSave,
  selectedDate,
}: TodoModalProps) {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("09:00");
  const [category, setCategory] = useState("Work");
  const [subTasks, setSubTasks] = useState<string[]>([""]); // 하위 목표 입력창 리스트

  if (!isOpen) return null;

  const handleAddSubTask = () => setSubTasks([...subTasks, ""]);

  const handleSave = () => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      date: selectedDate,
      time,
      title,
      category,
      subTasks: subTasks
        .filter((t) => t.trim() !== "")
        .map((t) => ({
          id: Math.random().toString(),
          title: t,
          completed: false,
        })),
      note: "",
    };
    onSave(newTodo);
    setTitle("");
    setSubTasks([""]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div className="bg-white w-[450px] rounded-[32px] p-8 shadow-2xl border border-white">
        <h3 className="text-xl font-bold mb-6 text-slate-800">
          새로운 스케줄 등록
        </h3>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-400 ml-1">
              제목
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-50 p-4 rounded-2xl outline-none focus:ring-2 ring-indigo-100"
              placeholder="무엇을 하실 예정인가요?"
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-xs font-bold text-slate-400 ml-1">
                시간
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-slate-50 p-4 rounded-2xl outline-none"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs font-bold text-slate-400 ml-1">
                카테고리
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50 p-4 rounded-2xl outline-none"
              >
                <option>Work</option>
                <option>Study</option>
                <option>Health</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-400 ml-1">
              하위 목표
            </label>
            <div className="space-y-2 mt-1">
              {subTasks.map((task, idx) => (
                <input
                  key={idx}
                  value={task}
                  onChange={(e) => {
                    const newTasks = [...subTasks];
                    newTasks[idx] = e.target.value;
                    setSubTasks(newTasks);
                  }}
                  className="w-full bg-slate-50/50 border border-slate-100 p-3 rounded-xl text-sm"
                  placeholder={`목표 ${idx + 1}`}
                />
              ))}
              <button
                onClick={handleAddSubTask}
                className="text-xs text-indigo-500 font-bold px-1"
              >
                + 목표 추가하기
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button
            onClick={onClose}
            className="flex-1 py-4 bg-slate-100 text-slate-500 font-bold rounded-2xl"
          >
            취소
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg"
          >
            저장하기
          </button>
        </div>
      </div>
    </div>
  );
}

