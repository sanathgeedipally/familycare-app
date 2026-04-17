import React, { useState } from "react";

const AddMemberModal = ({ onSave, onClose }) => {
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("Self");

  const handleSave = () => {
    if (!name.trim()) {
      alert("Name is required");
      return;
    }
    onSave({ name, relation });
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4 z-50"
      style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="glass-modal rounded-2xl p-6 w-full max-w-sm">
        <h2 className="text-white text-xl font-semibold mb-5">
          Add Family Member
        </h2>

        <div className="space-y-3">
          <div>
            <label className="text-white/60 text-xs uppercase tracking-wide block mb-1">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="text-white/60 text-xs uppercase tracking-wide block mb-1">
              Relation
            </label>
            <select
              value={relation}
              onChange={(e) => setRelation(e.target.value)}
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm"
            >
              {[
                "Self",
                "Mother",
                "Father",
                "Grandparent",
                "Sibling",
                "Other",
              ].map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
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
            Save Member
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddMemberModal;
