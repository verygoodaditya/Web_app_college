import React, { useState, useEffect } from "react";
import { Calendar, Plus, CheckCircle2 } from "lucide-react";
import InputGroup from "./components/InputGroup";
import FilterBtn from "./components/FilterBtn";
import AssignmentCard from "./components/AssignmentCard";

const App = () => {
  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem("midnight-deadlines");
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({ title: "", subject: "", dueDate: "" });
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("midnight-deadlines", JSON.stringify(assignments));
  }, [assignments]);

  const addAssignment = (e) => {
    e.preventDefault();
    if (!form.title || !form.dueDate) return;

    const newEntry = {
      ...form,
      id: Date.now(),
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setAssignments([newEntry, ...assignments]);
    setForm({ title: "", subject: "", dueDate: "" });
  };

  const toggleComplete = (id) => {
    setAssignments(
      assignments.map((a) =>
        a.id === id ? { ...a, completed: !a.completed } : a,
      ),
    );
  };

  const deleteAssignment = (id) => {
    setAssignments(assignments.filter((a) => a.id !== id));
  };

  const getTimeLeft = (dateString) => {
    const now = new Date();
    const target = new Date(dateString);
    const diff = target - now;

    if (diff <= 0) return { text: "Overdue", status: "overdue" };

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0)
      return {
        text: `${days}d ${hours}h left`,
        status: days < 2 ? "urgent" : "normal",
      };
    return { text: `${hours}h remaining`, status: "urgent" };
  };

  const filteredAssignments = assignments
    .filter((a) => {
      if (filter === "pending") return !a.completed;
      if (filter === "completed") return a.completed;
      return true;
    })
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-200 font-sans p-4 md:p-8 lg:p-12">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12 border-b border-white/5 pb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Calendar className="text-blue-500 w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Deadline Command
            </h1>
          </div>
          <p className="text-slate-500 text-sm">
            Strategic overview of your academic timeline.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#0d1117] border border-white/5 rounded-3xl p-6 shadow-xl">
              <h2 className="text-sm uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2 font-semibold">
                <Plus className="w-4 h-4" /> Register Assignment
              </h2>
              <form onSubmit={addAssignment} className="space-y-4">
                <InputGroup
                  label="Title"
                  placeholder="e.g. Physics Lab Report"
                  value={form.title}
                  onChange={(v) => setForm({ ...form, title: v })}
                />
                <InputGroup
                  label="Subject"
                  placeholder="e.g. Science"
                  value={form.subject}
                  onChange={(v) => setForm({ ...form, subject: v })}
                />
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold ml-1">
                    Deadline
                  </label>
                  <input
                    type="datetime-local"
                    className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm focus:border-blue-500 outline-none transition-all text-slate-400"
                    value={form.dueDate}
                    onChange={(e) =>
                      setForm({ ...form, dueDate: e.target.value })
                    }
                  />
                </div>
                <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98] mt-2">
                  Add to Ledger
                </button>
              </form>
            </div>

            <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-4 flex gap-2">
              <FilterBtn
                active={filter === "all"}
                label="All"
                onClick={() => setFilter("all")}
              />
              <FilterBtn
                active={filter === "pending"}
                label="Pending"
                onClick={() => setFilter("pending")}
              />
              <FilterBtn
                active={filter === "completed"}
                label="Done"
                onClick={() => setFilter("completed")}
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <h2 className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-2 ml-1">
              Upcoming Milestones
            </h2>
            {filteredAssignments.length === 0 ? (
              <div className="text-center py-24 bg-white/[0.02] border border-dashed border-white/5 rounded-3xl">
                <div className="inline-flex p-4 rounded-full bg-slate-900 mb-4">
                  <CheckCircle2 className="w-8 h-8 text-slate-700" />
                </div>
                <p className="text-slate-500 font-medium italic">
                  Clear horizons. No deadlines detected.
                </p>
              </div>
            ) : (
              filteredAssignments.map((assignment) => (
                <AssignmentCard
                  key={assignment.id}
                  data={assignment}
                  timeLeft={getTimeLeft(assignment.dueDate)}
                  onToggle={() => toggleComplete(assignment.id)}
                  onDelete={() => deleteAssignment(assignment.id)}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

<InputGroup />;
<FilterBtn />;
<AssignmentCard />;

export default App;
