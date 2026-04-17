import { useState } from "react";

const scheduleOptions = [
  { value: "morning", icon: "🌅", label: "Morning" },
  { value: "afternoon", icon: "☀️", label: "Afternoon" },
  { value: "night", icon: "🌙", label: "Night" },
];

const AddMedicineModal = ({ memberId, onSave, onClose }) => {
  const [name, setName] = useState("");
  const [dose, setDose] = useState("");
  const [schedule, setSchedule] = useState([]);
  const [instructions, setInstructions] = useState("");

  const toggleSlot = (value) =>
    setSchedule((prev) =>
      prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value],
    );

  const handleSave = () => {
    if (!name.trim()) {
      alert("Medicine name is required");
      return;
    }
    if (!dose.trim()) {
      alert("Dose is required");
      return;
    }
    if (schedule.length === 0) {
      alert("Select at least one schedule");
      return;
    }
    onSave(memberId, { name, dose, schedule, instructions });
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4 z-50"
      style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="glass-modal rounded-2xl p-6 w-full max-w-sm">
        <h2 className="text-white text-xl font-semibold mb-5">Add Medicine</h2>

        <div className="space-y-3">
          <div>
            <label className="text-white/60 text-xs uppercase tracking-wide block mb-1">
              Medicine Name
            </label>
            <input
              type="text"
              placeholder="e.g. Paracetamol"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="text-white/60 text-xs uppercase tracking-wide block mb-1">
              Dose
            </label>
            <input
              type="text"
              placeholder="e.g. 500mg"
              value={dose}
              onChange={(e) => setDose(e.target.value)}
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="text-white/60 text-xs uppercase tracking-wide block mb-2">
              Schedule
            </label>
            <div className="flex gap-2">
              {scheduleOptions.map(({ value, icon, label }) => {
                const selected = schedule.includes(value);
                return (
                  <button
                    key={value}
                    onClick={() => toggleSlot(value)}
                    className={`flex-1 rounded-xl py-2.5 text-xs font-medium flex flex-col items-center gap-1 transition-all ${
                      selected
                        ? "bg-white/30 border border-white/60 text-white"
                        : "bg-white/10 border border-white/20 text-white/50"
                    }`}
                  >
                    <span className="text-lg">{icon}</span>
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-white/60 text-xs uppercase tracking-wide block mb-1">
              Instructions{" "}
              <span className="normal-case opacity-50">(optional)</span>
            </label>
            <textarea
              placeholder="e.g. Take after food"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              rows={2}
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm resize-none"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="btn-glass rounded-xl px-4 py-2.5 text-sm flex-1 opacity-70"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="btn-glass rounded-xl px-4 py-2.5 text-sm flex-1 font-semibold"
          >
            Save Medicine
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddMedicineModal;
