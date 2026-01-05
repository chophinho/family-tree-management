import React from "react";
import { useNavigate } from "react-router-dom";
import "./MemberItem.css";

const MemberItem = ({ member, onAdd, onDelete }) => {
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate(`/member/${member.id}`);
  };
  const member_img = "/images/macdinh2.png";
  const memberStyle = {
    backgroundImage: `url(${member_img})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  return (
    <div className="member" onClick={handleNavigate} style={memberStyle}>
      <div className="bot-half">
        <div
          className="bottom-left"
          onClick={(e) => {
            e.stopPropagation();
            onAdd(member.id);
          }}
        >
          Add
        </div>
        <div
          className="bottom-right"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(member.id);
          }}
        >
          Delete
        </div>
      </div>
      <div className="top-half">
        <div>{member.name}</div>
      </div>
    </div>
  );
};

export default MemberItem;
