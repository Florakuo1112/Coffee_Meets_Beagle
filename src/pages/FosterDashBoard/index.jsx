import { useState } from "react";
import ViewMyPet from "./ViewMyPet";
import CreateMyPet from "./CreateMyPet";

function Pets() {
  const [view, setView] = useState("list"); // list | form
  const [editingPet, setEditingPet] = useState(null);

  const openCreate = () => {
    setEditingPet(null);
    setView("form");
  };

  const openEdit = (pet) => {
    setEditingPet(pet);
    setView("form");
  };

  const closeForm = () => {
    setEditingPet(null);
    setView("list");
  };

  return (
    <div className="mx-auto w-full space-y-8 sm:px-4">
      {view === "list" && (
        <ViewMyPet onCreate={openCreate} onEdit={openEdit} />
      )}
      {view === "form" && (
        <CreateMyPet pet={editingPet} onClose={closeForm} />
      )}
    </div>
  );
}

export default Pets;
