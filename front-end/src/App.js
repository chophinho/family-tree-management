import "./App.css";
import HomePage from "./Components/Home/HomePage";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import NavBar from "./Components/NavBar/NavBar";
import Footer from "./Components/Footer/Footer";
import Sidebar from "./Components/SideBar/SideBar";
import MemberDetail from "./Components/MemberDetail/MemberDetail";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import RelationPage from "./Components/relationPage/relationPage";

function App() {
  return (
    <Router>
      <div>
        <NavBar />

        <div>
          <div className="App">
            <Sidebar></Sidebar>
            <div className="center">
              <ToastContainer
                position="top-center"
                autoClose={3000}
                hideProgressBar={true}
              />
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/member/:id" element={<MemberDetail />} />
                <Route path="/relation" element={<RelationPage />} />
              </Routes>
            </div>
          </div>
        </div>
        <Footer></Footer>
      </div>
    </Router>
  );
}

export default App;
