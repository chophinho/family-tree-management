import React from "react";
import { useSelector } from "react-redux";
import "./Footer.css";

const Footer = () => {
  const user = useSelector((state) => state.auth.login.currentUser);
  const members = useSelector((state) => state.member.list || []);

  const totalMembers = members.length;

  return (
    <footer className="footer">
      <div className="footer-content">
        {user ? (
          <>
            <p>
              Sơ đồ cây gia phả của người dùng <span>{user.username}</span>
            </p>
            <p>
              Tổng số thành viên: <span>{totalMembers}</span>
            </p>
          </>
        ) : (
          <p>Vui lòng đăng nhập để xem thông tin cây gia phả.</p>
        )}
      </div>
    </footer>
  );
};

export default Footer;
