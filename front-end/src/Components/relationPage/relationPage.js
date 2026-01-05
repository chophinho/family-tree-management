import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getAllMember, getRelation } from "../../Redux/apiCall";
import { buildTree } from "../buildTree";
import { RenderTree } from "./renderTree";
import "./relationPage.css";

const RelationPage = () => {
  const dispatch = useDispatch();
  const members = useSelector((state) =>
    Array.isArray(state.member.list) ? state.member.list : []
  );
  const currentUser = useSelector((state) => state.auth.login.currentUser);
  const relation = useSelector((state) => state.member.relation);

  const [selectedMembers, setSelectedMembers] = useState([]);
  const [treeData, setTreeData] = useState(null);

  useEffect(() => {
    if (currentUser) {
      getAllMember(currentUser._id, dispatch);
    }
  }, [currentUser, dispatch]);

  useEffect(() => {
    if (members && members.length > 0) {
      const tree = buildTree(members);
      setTreeData(tree);
    }
  }, [members]);

  const handleSelectMember = (memberId) => {
    if (selectedMembers.includes(memberId)) {
      setSelectedMembers(selectedMembers.filter((id) => id !== memberId));
    } else if (selectedMembers.length < 2) {
      setSelectedMembers([...selectedMembers, memberId]);
    }
  };

  const handleFindRelation = () => {
    if (selectedMembers.length === 2) {
      const [member1Id, member2Id] = selectedMembers;
      getRelation(currentUser._id, member1Id, member2Id, dispatch);
    } else {
      alert("Please select two members to find their relation.");
    }
  };

  return (
    <div className="relation-page">
      <div className="relation-overlay"></div>
      <h1>Find Relation Between Members</h1>
      {relation && <p className="relation-result">Relation: {relation}</p>}
      <button
        onClick={handleFindRelation}
        disabled={selectedMembers.length !== 2}
      >
        Find Relation
      </button>
      <div className="tree">
        {treeData ? (
          <ul>
            <RenderTree
              member={treeData}
              onSelect={handleSelectMember}
              selectedMembers={selectedMembers}
            />
          </ul>
        ) : (
          <p>No members available</p>
        )}
      </div>
    </div>
  );
};

export default RelationPage;
