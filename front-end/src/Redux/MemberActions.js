import { toast } from "react-toastify";
import { addNewMember, deleteMember, updateMember } from "./apiCall";

export const handleAddMember = async (
  newMember,
  parentId,
  currentUserId,
  dispatch,
  setNewMember,
  setShowForm
) => {
  if (!newMember.name || !newMember.gender) {
    toast.error("Name and Gender are required");
    return;
  }
  try {
    await addNewMember(currentUserId, parentId, newMember, dispatch);
    setNewMember({ name: "", gender: "" });
    toast.done("Added Sucessfully");
    setShowForm(false);
  } catch (err) {
    console.error(err);
    toast.error("Added Fail");
  }
};

export const handleDeleteMember = async (
  memberId,
  currentUserId,
  dispatch,
  setShowForm
) => {
  try {
    await deleteMember(currentUserId, memberId, dispatch);
    toast.error("Deleted Success");
    setShowForm(false);
  } catch {
    toast.error("Dleted fail");
  }
};
export const handleUpdateMember = async (
  memberId,
  currentUserId,
  updatedData,
  dispatch
) => {
  try {
    await updateMember(currentUserId, memberId, updatedData, dispatch);
    toast.done("Member update successfuly");
  } catch {
    toast.error("uppdate fail");
  }
};
