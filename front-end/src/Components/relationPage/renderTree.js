export const RenderTree = ({ member, onSelect, selectedMembers }) => {
  const isSelected = selectedMembers.includes(member.id);

  return (
    <li
      key={member.id}
      className={`member-item ${isSelected ? "selected" : ""}`}
    >
      <div
        className={`member ${isSelected ? "selected" : ""}`}
        onClick={() => onSelect(member.id)}
      >
        {member.name}
      </div>
      {member.children && (
        <ul>
          {member.children.map((child) => (
            <RenderTree
              key={child.id}
              member={child}
              onSelect={onSelect}
              selectedMembers={selectedMembers}
            />
          ))}
        </ul>
      )}
    </li>
  );
};
