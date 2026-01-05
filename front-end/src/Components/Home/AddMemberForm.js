import React from "react";
import "./AddMemberForm.css";

const AddMemberForm = ({
  newMember,
  setNewMember,
  handleAddMember,
  handleUpdateMember,
  setShowForm,
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedMember = { ...newMember, relation: "child" };

    if (newMember._id) {
      handleUpdateMember(updatedMember);
    } else {
      handleAddMember(updatedMember);
    }

    setShowForm(false);
  };

  return (
    <div className="add-member-form-overlay">
      <form className="add-member-form" onSubmit={handleSubmit}>
        <h3>{newMember._id ? "Update Member" : "Add New Member"}</h3>

        <input
          type="text"
          placeholder="Name"
          value={newMember.name}
          onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
        />
        <select
          value={newMember.gender}
          onChange={(e) =>
            setNewMember({ ...newMember, gender: e.target.value })
          }
        >
          <option>Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <input
          type="text"
          placeholder="Phone"
          value={newMember.phone}
          onChange={(e) =>
            setNewMember({ ...newMember, phone: e.target.value })
          }
        />
        <input
          type="date"
          value={newMember.birth}
          onChange={(e) =>
            setNewMember({ ...newMember, birth: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Describe"
          value={newMember.des}
          onChange={(e) => setNewMember({ ...newMember, des: e.target.value })}
        />

        <div>
          <button type="submit">
            {newMember._id ? "Update Member" : "Add Member"}
          </button>
          <button type="button" onClick={() => setShowForm(false)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddMemberForm;
