import { useState, useEffect } from "react";
import "./App.css";
import { loadData, saveData } from "./utils/storage";
import Dashboard from "./components/Dashboard";
import AddMedicineModal from "./components/AddMedicineModal";
import AddMemberModal from "./components/AddMemberModal";

function App() {
  const [data, setData] = useState(loadData());
  const [showAddMember, setShowAddMember] = useState(false);
  const [activeMemberId, setActiveMemberId] = useState(null);
  useEffect(() => {
    saveData(data);
  }, [data]);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    const lastOpened = localStorage.getItem("lastOpenedDate");

    if (lastOpened !== today) {
      clearTodayMarks();
      localStorage.setItem("lastOpenedDate", today);
    }
  }, []);

  const addMember = (memberData) => {
    const newMember = {
      id: Date.now().toString(),
      name: memberData.name,
      relation: memberData.relation,
      medicines: [],
    };

    setData((prevData) => ({
      ...prevData,
      members: [...prevData.members, newMember],
    }));
  };

  const deleteMember = (memberId) => {
    setData((prevData) => ({
      ...prevData,
      members: prevData.members.filter((member) => member.id !== memberId),
    }));
  };

  const addMedicine = (memberId, medicineData) => {
    const newMedicine = {
      id: Date.now().toString(),
      name: medicineData.name,
      dose: medicineData.dose,
      schedule: medicineData.schedule,
      instructions: medicineData.instructions,
      takenToday: {},
    };
    setData((prevData) => ({
      ...prevData,
      members: prevData.members.map((member) => {
        if (member.id === memberId) {
          return {
            ...member,
            medicines: [...member.medicines, newMedicine],
          };
        }
        return member;
      }),
    }));
  };

  function markTaken(memberId, medicineId, slot) {
    const today = new Date().toISOString().split("T")[0];

    setData((prevData) => ({
      ...prevData,
      members: prevData.members.map((member) => {
        if (member.id !== memberId) return member;

        return {
          ...member,
          medicines: member.medicines.map((medicine) => {
            if (medicine.id !== medicineId) return medicine;

            const todaySlots = medicine.takenToday[today] || [];

            let updatedSlots;

            if (todaySlots.includes(slot)) {
              // remove (untoggle)
              updatedSlots = todaySlots.filter((s) => s !== slot);
            } else {
              // add
              updatedSlots = [...todaySlots, slot];
            }

            return {
              ...medicine,
              takenToday: {
                ...medicine.takenToday,
                [today]: updatedSlots,
              },
            };
          }),
        };
      }),
    }));
  }

  function clearTodayMarks() {
    setData((prevData) => ({
      ...prevData,
      members: prevData.members.map((member) => ({
        ...member,
        medicines: member.medicines.map((medicine) => ({
          ...medicine,
          takenToday: {},
        })),
      })),
    }));
  }
  return (
    <main>
      <Dashboard
        members={data.members}
        onAddMember={addMember}
        onDeleteMember={deleteMember}
        onAddMedicine={addMedicine}
        onMarkTaken={markTaken}
        onOpenAddMember={() => setShowAddMember(true)}
        onOpenAddMedicine={(id) => setActiveMemberId(id)}
      />
      {showAddMember && (
        <AddMemberModal
          onSave={(memberData) => {
            addMember(memberData);
            setShowAddMember(false);
          }}
          onClose={() => setShowAddMember(false)}
        />
      )}
      {activeMemberId && (
        <AddMedicineModal
          memberId={activeMemberId}
          onSave={(memberId, med) => {
            addMedicine(memberId, med);
            setActiveMemberId(null);
          }}
          onClose={() => setActiveMemberId(null)}
        />
      )}
    </main>
  );
}

export default App;
