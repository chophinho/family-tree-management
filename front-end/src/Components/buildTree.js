import "./buildTree.css";
import MemberItem from "./MemberItem/MemberItem";
export const buildTree = (members) => {
  const map = {};
  let root = null;

  members.forEach((member) => {
    map[member._id] = { id: member._id, name: member.name, children: [] };
  });

  members.forEach((member) => {
    if (member.parentId) {
      if (map[member.parentId]) {
        map[member.parentId].children.push(map[member._id]);
      } else {
        console.warn(`Parent ID ${member.parentId} does not exist`);
      }
    } else {
      root = map[member._id];
    }
  });

  return root;
};

// HomePage.jsx

export const RenderTree = ({ member, onAdd, onDelete }) => {
  console.log("Rendering member:", member);
  return (
    <li key={member.id}>
      <MemberItem member={member} onAdd={onAdd} onDelete={onDelete} />

      {member.children && (
        <ul>
          {member.children.map((child) => (
            <RenderTree
              key={child.id}
              member={child}
              onAdd={onAdd}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </li>
  );
};
