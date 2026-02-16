import { CheckCircle2, AlertCircle, Clock, Trash2 } from "lucide-react";

const AssignmentCard = ({ data, timeLeft, onToggle, onDelete }) => {
  const isUrgent = timeLeft.status === "urgent" && !data.completed;
  const isOverdue = timeLeft.status === "overdue" && !data.completed;

  return (
    <div
      className={`group bg-[#0d1117] border border-white/5 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all hover:border-white/10 ${isUrgent ? "ring-1 ring-orange-500/30 bg-orange-500/[0.02]" : ""} ${isOverdue ? "ring-1 ring-red-500/30 bg-red-500/[0.02]" : ""} ${data.completed ? "opacity-40 grayscale pointer-events-none sm:pointer-events-auto" : ""}`}
    >
      <div className="flex items-center gap-5 w-full sm:w-auto">
        <button
          onClick={onToggle}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${data.completed ? "bg-blue-500 border-blue-500 text-white" : "border-slate-700 hover:border-blue-500"}`}
        >
          {data.completed && <CheckCircle2 size={14} />}
        </button>
        <div>
          <h3
            className={`font-semibold text-slate-200 ${data.completed ? "line-through text-slate-500" : ""}`}
          >
            {data.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] uppercase tracking-widest text-blue-500 font-bold bg-blue-500/10 px-2 py-0.5 rounded">
              {data.subject}
            </span>
            {isUrgent && (
              <span className="flex items-center gap-1 text-[10px] text-orange-500 animate-pulse font-bold uppercase">
                <AlertCircle size={10} /> Urgent
              </span>
            )}
            {isOverdue && (
              <span className="flex items-center gap-1 text-[10px] text-red-500 font-bold uppercase">
                Overdue
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between w-full sm:w-auto sm:justify-end gap-6 border-t sm:border-t-0 border-white/5 pt-4 sm:pt-0">
        <div className="text-left sm:text-right">
          <div
            className={`font-mono text-sm font-bold flex items-center gap-2 sm:justify-end ${isOverdue ? "text-red-500" : isUrgent ? "text-orange-400" : "text-slate-400"}`}
          >
            <Clock size={14} />
            {data.completed ? "Completed" : timeLeft.text}
          </div>
          <div className="text-[10px] text-slate-600 uppercase mt-1 tracking-tighter">
            {new Date(data.dueDate).toLocaleDateString()} at{" "}
            {new Date(data.dueDate).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
        <button
          onClick={onDelete}
          className="p-2.5 text-slate-800 hover:text-red-500 bg-white/[0.02] sm:bg-transparent rounded-lg transition-all"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};
export default AssignmentCard;
