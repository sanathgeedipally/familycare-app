import React from "react";
import ProgressBar from "./ProgressBar";
import MemberCard from "./MemberCard";

const Dashboard = ({
  members,
  onAddMember,
  onDeleteMember,
  onAddMedicine,
  onMarkTaken,
  onOpenAddMember,
  onOpenAddMedicine,
}) => {
  const today = new Date().toISOString().split("T")[0];

  const total = members.reduce((sum, member) =>
    sum + member.medicines.reduce((medSum, medicine) =>
      medSum + medicine.schedule.length, 0), 0);

  const taken = members.reduce((sum, member) =>
    sum + member.medicines.reduce((medSum, medicine) =>
      medSum + (medicine.takenToday[today]?.length || 0), 0), 0);

  return (
    <div className="max-w-3xl mx-auto p-4 pb-10">
      {/* Header */}
      <div className="text-center mb-6 pt-4">
        <h1 className="text-4xl font-bold text-white drop-shadow-lg tracking-tight">
          💊 FamilyCare
        </h1>
        <p className="text-white/60 text-sm mt-1">Daily medicine tracker</p>
      </div>

      {/* Progress strip */}
      <div className="glass rounded-2xl p-4 mb-6 flex items-center justify-between gap-4">
        <div className="flex-1">
          <p className="text-white/70 text-xs mb-1 font-medium uppercase tracking-wide">
            Today's Progress
          </p>
          <ProgressBar total={total} taken={taken} />
        </div>
        <button
          onClick={onOpenAddMember}
          className="btn-glass rounded-xl px-4 py-2 text-sm whitespace-nowrap"
        >
          + Add Member
        </button>
      </div>

      {/* Members */}
      {members.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center">
          <p className="text-white/50 text-lg">No family members added yet.</p>
          <p className="text-white/30 text-sm mt-2">Tap "Add Member" to get started</p>
        </div>
      ) : (
        members.map((member) => (
          <MemberCard
            key={member.id}
            member={member}
            onDelete={onDeleteMember}
            onAddMedicine={onAddMedicine}
            onMarkTaken={onMarkTaken}
            onOpenAddMedicine={onOpenAddMedicine}
          />
        ))
      )}
    </div>
  );
};

export default Dashboard;