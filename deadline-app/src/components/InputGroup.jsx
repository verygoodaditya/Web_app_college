const InputGroup = ({ label, placeholder, value, onChange }) => (
  <div className="space-y-2">
    <label className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold ml-1">
      {label}
    </label>
    <input
      type="text"
      placeholder={placeholder}
      className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-700"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

export default InputGroup;
