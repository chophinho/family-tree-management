import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  handleDeleteMember,
  handleUpdateMember,
} from "../../Redux/MemberActions";
import AddMemberForm from "../Home/AddMemberForm";
import "./MemberDetail.css";

const MemberDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const members = useSelector((state) => state.member.list || []);
  const currentUser = useSelector((state) => state.auth.login.currentUser);

  const [member, setMember] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newMember, setNewMember] = useState({});

  const formatDate = (date) => {
    if (!date) return "";
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  useEffect(() => {
    const foundMember = members.find((m) => m._id === id);
    if (foundMember) {
      setMember(foundMember);
      setNewMember(foundMember);
    } else {
      navigate("/");
    }
  }, [id, members, navigate]);
  console.log(member);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this member?"
    );
    if (confirmed) {
      await handleDeleteMember(id, currentUser._id, dispatch);
      toast.success("Member deleted successfully!");
      navigate("/");
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleUpdate = async (updatedMember) => {
    const result = await handleUpdateMember(
      id,
      currentUser._id,
      updatedMember,
      dispatch
    );
    if (result.success) {
      toast.success("Member updated successfully!");
      setMember(updatedMember);
      setIsEditing(false);
    } else {
      toast.error(result.message || "Failed to update member.");
    }
  };

  return (
    <div className="member-detail-box">
      <button className="close-btn" onClick={() => navigate("/")}>
        &times;
      </button>

      {isEditing ? (
        <AddMemberForm
          newMember={newMember}
          setNewMember={setNewMember}
          handleAddMember={() => {}}
          handleUpdateMember={handleUpdate}
          setShowForm={setIsEditing}
        />
      ) : (
        <>
          {member && (
            <>
              <h2>Member Detail</h2>
              <p>
                <strong>Name:</strong> {member.name}
              </p>
              <p>
                <strong>Gender:</strong> {member.gender}
              </p>
              <p>
                <strong>Phone:</strong>{" "}
                {member.phone ? member.phone : "chưa cập nhật"}
              </p>
              <p>
                <strong>Birth:</strong>{" "}
                {member.birth ? formatDate(member.birth) : "Chưa cập nhật"}
              </p>
              <p>
                <strong>Describe:</strong>{" "}
                {member.des ? member.des : "Chưa cập nhật"}
              </p>

              <button className="btn edit-btn" onClick={handleEdit}>
                Edit
              </button>
              <button className="btn delete-btn" onClick={handleDelete}>
                Delete
              </button>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default MemberDetail;
