"use client";

import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  isSameMonth,
  isSameDay,
  addDays,
  eachDayOfInterval,
} from "date-fns";
import { Todo } from "@/app/page";

interface CalendarProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  todos: Todo[];
}

export default function CalendarView({
  selectedDate,
  onSelectDate,
  todos,
}: CalendarProps) {
  const currentMonth = new Date(2026, 2); // 2026년 3월 기준 (월은 0부터 시작)

  // 달력 렌더링을 위한 날짜 계산
  const monthStart = startOfMonth(selectedDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const nextMonth = () => onSelectDate(addMonths(selectedDate, 1));
  const prevMonth = () => onSelectDate(subMonths(selectedDate, 1));

  return (
    <section className="flex-1 p-10 overflow-y-auto">
      <div className="bg-white/70 backdrop-blur-md rounded-[40px] border border-white shadow-2xl shadow-indigo-100/50 p-10 h-full flex flex-col">
        {/* 달력 헤더 */}
        <div className="flex justify-between items-center mb-10 px-4">
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">
            {format(selectedDate, "MMMM yyyy")}
          </h2>
          <div className="flex gap-3">
            <button
              onClick={prevMonth}
              className="p-3 hover:bg-white rounded-2xl transition shadow-sm border border-slate-100 text-slate-400"
            >
              ◀
            </button>
            <button
              onClick={nextMonth}
              className="p-3 hover:bg-white rounded-2xl transition shadow-sm border border-slate-100 text-slate-400"
            >
              ▶
            </button>
          </div>
        </div>

        {/* 요일 행 */}
        <div className="grid grid-cols-7 mb-6 text-center text-slate-400 font-bold text-xs tracking-widest">
          {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((day) => (
            <div key={day} className="py-2">
              {day}
            </div>
          ))}
        </div>

        {/* 날짜 그리드 */}
        <div className="grid grid-cols-7 gap-2 flex-1">
          {calendarDays.map((day, idx) => {
            // 해당 날짜에 일정이 있는지 확인
            const dateKey = format(day, "yyyy-MM-dd");
            const hasTodos = todos.some((t) => t.date === dateKey);
            const isSelected = isSameDay(day, selectedDate);
            const isCurrentMonth = isSameMonth(day, monthStart);

            return (
              <div
                key={idx}
                onClick={() => onSelectDate(day)}
                className={`
                  relative h-full min-h-[100px] p-4 rounded-[24px] transition-all cursor-pointer border
                  ${!isCurrentMonth ? "opacity-20" : "opacity-100"}
                  ${
                    isSelected
                      ? "bg-white shadow-xl border-indigo-200 ring-4 ring-indigo-50/50 scale-[1.02] z-10"
                      : "hover:bg-white/50 border-transparent"
                  }
                `}
              >
                <span
                  className={`text-lg font-bold ${isSelected ? "text-indigo-600" : "text-slate-700"}`}
                >
                  {format(day, "d")}
                </span>

                {/* 일정 표시 점(Dot) */}
                {hasTodos && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-sm shadow-indigo-200" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
