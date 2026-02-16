const FilterBtn = ({ active, label, onClick }) => (
  <button
    onClick={onClick}
    className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${active ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "text-slate-500 hover:bg-white/5"}`}
  >
    {label}
  </button>
);

export default FilterBtn;
