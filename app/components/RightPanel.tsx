import { Todo } from "@/app/page";
import { format } from "date-fns";

interface RightPanelProps {
  selectedDate: Date;
  dailyTodos: Todo[];
  onOpenModal: () => void;
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  onToggleSubTask: (todoId: string, subTaskId: string) => void;
}

export default function RightPanel({
  selectedDate,
  dailyTodos,
  onOpenModal,
  setTodos,
}: RightPanelProps) {
  // 하위 할 일 전체 개수 대비 완료 개수 계산
  const allSubTasks = dailyTodos.flatMap((t) => t.subTasks);
  const done = allSubTasks.filter((s) => s.completed).length;
  const progress =
    allSubTasks.length > 0 ? Math.round((done / allSubTasks.length) * 100) : 0;

  return (
    <aside className="w-[420px] bg-white/50 backdrop-blur-2xl border-l border-white p-8 flex flex-col h-full">
      <div className="mb-10">
        <h2 className="text-3xl font-black text-slate-800">
          {format(selectedDate, "do, MMMM")}
        </h2>
        <div className="mt-4 p-4 bg-white/80 rounded-2xl shadow-sm border border-white">
          <div className="flex justify-between text-sm font-bold mb-2">
            <span className="text-indigo-600">Daily Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-400 to-blue-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-4">
        {dailyTodos.length === 0 ? (
          <div className="py-20 text-center text-slate-400 border-2 border-dashed border-slate-200 rounded-[32px]">
            일정이 없습니다. <br /> 첫 번째 목표를 세워보세요!
          </div>
        ) : (
          dailyTodos.map((todo) => (
            <div
              key={todo.id}
              className="p-6 bg-white rounded-[28px] shadow-sm border border-slate-50"
            >
              <h4 className="font-bold text-slate-800 mb-4">{todo.title}</h4>
              <div className="space-y-3">
                {todo.subTasks.map((st) => (
                  <label
                    key={st.id}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={st.completed}
                      className="w-5 h-5 rounded-full accent-indigo-500"
                      readOnly
                    />
                    <span
                      className={`text-sm ${st.completed ? "line-through text-slate-300" : "text-slate-600"}`}
                    >
                      {st.title}
                    </span>
                    <input
                      type="checkbox"
                      checked={st.completed}
                      onChange={() => onToggleSubTask(todo.id, st.id)} // 👈 클릭 시 부모 함수 실행!
                      className="w-5 h-5 rounded-full accent-indigo-500 cursor-pointer"
                    />
                  </label>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      <button
        onClick={onOpenModal}
        className="mt-8 w-full py-5 bg-slate-900 text-white font-bold rounded-[24px] shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
      >
        + Add New Schedule
      </button>
    </aside>
  );
}
