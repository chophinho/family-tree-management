import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { logoutUser } from "../../Redux/apiCall";
import "./navbar.css";

const NavBar = () => {
  const user = useSelector((state) => state.auth.login.currentUser);
  const members = useSelector((state) => state.member.list || []);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Xử lý tìm kiếm thành viên
  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    if (query) {
      const results = members.filter((member) =>
        member.name.toLowerCase().includes(query)
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  // Hàm kiểm soát hiển thị kết quả tìm kiếm
  const handleFocus = () => setIsSearchFocused(true);
  const handleBlur = () => setIsSearchFocused(false);

  // Hàm reset ô tìm kiếm khi chọn kết quả
  const handleResultClick = () => {
    setSearchQuery("");
    setSearchResults([]);
    setIsSearchFocused(false);
  };

  // Xử lý đăng xuất
  const handleLogout = () => {
    logoutUser(dispatch, navigate); // Chỉ cần dispatch và navigate
  };

  return (
    <nav className="navbar-container">
      {/* Thanh tìm kiếm */}
      <div
        className="navbar-search"
        onMouseEnter={handleFocus}
        onMouseLeave={handleBlur}
      >
        <input
          type="text"
          placeholder="Search member..."
          value={searchQuery}
          onChange={handleSearch}
          onFocus={handleFocus}
          onBlur={() => {
            if (!searchResults.length) handleBlur();
          }}
        />
        {isSearchFocused && searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map((member) => (
              <Link
                key={member._id}
                to={`/member/${member._id}`}
                className="search-result-item"
                onClick={handleResultClick}
              >
                {member.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Các nút điều hướng */}
      <Link to="/" className="navbar-home">
        Home
      </Link>
      {user ? (
        <>
          <p className="navbar-user">
            Hi, <span>{user.username}</span>
          </p>
          <Link to="/login" onClick={handleLogout} className="navbar-logout">
            Log out
          </Link>
        </>
      ) : (
        <>
          <Link to="/login" className="navbar-login">
            Login
          </Link>
          <Link to="/register" className="navbar-register">
            Register
          </Link>
        </>
      )}
    </nav>
  );
};

export default NavBar;
