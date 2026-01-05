import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getAllMember } from "../../Redux/apiCall";
import { handleAddMember, handleDeleteMember } from "../../Redux/MemberActions";
import AddMemberForm from "./AddMemberForm";
import { buildTree } from "../buildTree";
import { RenderTree } from "../buildTree";

const HomePage = () => {
  const dispatch = useDispatch();
  const members = useSelector((state) =>
    Array.isArray(state.member.list) ? state.member.list : []
  );
  const currentUser = useSelector((state) => state.auth.login.currentUser);

  const [newMember, setNewMember] = useState({
    name: "",
    gender: "",
    relation: "",
  });
  const [parentId, setParentId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [treeData, setTreeData] = useState(null);

  useEffect(() => {
    if (currentUser) {
      getAllMember(currentUser._id, dispatch);
    }
  }, [currentUser, dispatch]);
  useEffect(() => {
    if (treeData) {
    }
  }, [treeData]);

  useEffect(() => {
    if (members && members.length > 0) {
      const tree = buildTree(members);
      setTreeData(tree);
    } else {
      console.log("No members available");
      setTreeData(null);
    }
  }, [members]);

  const handleShowForm = (parentId = null) => {
    setParentId(parentId);
    setShowForm(true);
  };

  const handleAddMemberLocal = (newMember) => {
    if (currentUser) {
      const adjustedParentId = parentId || null;
      handleAddMember(
        newMember,
        adjustedParentId,
        currentUser._id,
        dispatch,
        setNewMember,
        setShowForm
      );
    }
  };

  const handleDeleteMemberLocal = (id) => {
    if (currentUser) {
      handleDeleteMember(id, currentUser._id, dispatch, setShowForm);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      {treeData ? (
        <div className="tree">
          <ul>
            <RenderTree
              member={treeData}
              onAdd={handleShowForm}
              onDelete={handleDeleteMemberLocal}
            />
          </ul>
        </div>
      ) : showForm ? (
        <AddMemberForm
          newMember={newMember}
          setNewMember={setNewMember}
          handleAddMember={handleAddMemberLocal}
          setShowForm={setShowForm}
        />
      ) : (
        <button onClick={() => setShowForm(true)}>Add First Member</button>
      )}

      {showForm && (
        <AddMemberForm
          newMember={newMember}
          setNewMember={setNewMember}
          handleAddMember={handleAddMemberLocal}
          setShowForm={setShowForm}
        />
      )}
    </div>
  );
};

export default HomePage;
