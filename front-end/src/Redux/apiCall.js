import axios from "axios";
import { toast } from "react-toastify";
import {
  loginFailed,
  loginStart,
  loginSuccess,
  registerFailed,
  registerStart,
  registerSuccess,
  logoutFailed,
  logoutStart,
  logoutSuccess,
} from "./authSlide";
import {
  getMemberStart,
  getMemberFailed,
  getMemberSuccess,
  addMemberFailed,
  addMemberStart,
  addMemberSuccess,
  deleteMemberStart,
  deleteMemberFailed,
  deleteMemberSuccess,
  updateMemberStart,
  updateMemberFailed,
  updateMemberSuccess,
  getRelationFailed,
  getRelationStart,
  getRelationSuccess,
} from "./memberSlice";

export const loginUser = async (user, dispatch, navigate) => {
  dispatch(loginStart());
  try {
    const res = await axios.post("/api/v1/auth/login", user);
    localStorage.setItem("userToken", res.data);
    dispatch(loginSuccess(res.data));
    toast.success("Login successful!");
    navigate("/");
  } catch (error) {
    dispatch(loginFailed());
    toast.error("Login failed. Please check your username and password.");
  }
};
export const logoutUser = async (dispatch) => {
  dispatch(logoutStart());
  try {
    await axios.post("/api/v1/auth/logout");
    dispatch(logoutSuccess());
    toast.success("Logout successful!");
  } catch (error) {
    dispatch(logoutFailed());
  }
};

export const registerUser = async (user, dispatch, navigate) => {
  dispatch(registerStart());
  try {
    const res = await axios.post("/api/v1/auth/register", user);

    dispatch(registerSuccess(res.data));
    navigate("/login");
  } catch (error) {
    dispatch(registerFailed());
    toast.error("Register failed.");
  }
};

export const getAllMember = async (userId, dispatch) => {
  dispatch(getMemberStart());
  try {
    const res = await axios.get(`/api/v1/member/${userId}/getAllMember`);
    dispatch(getMemberSuccess(res.data));
  } catch (err) {
    console.error(
      "Error fetching members:",
      err.response ? err.response.data : err.message
    );
    dispatch(getMemberFailed());
    toast.error("Failed");
  }
};

export const addNewMember = async (userId, parentId, newMember, dispatch) => {
  dispatch(addMemberStart());
  try {
    const res = await axios.post(
      `/api/v1/member/${userId}/add/${parentId}`,
      newMember
    );
    dispatch(addMemberSuccess(res.data));
    getAllMember(userId, dispatch);
  } catch (err) {
    console.error(
      "Error fetching members:",
      err.response ? err.response.data : err.message
    );
    dispatch(addMemberFailed());
  }
};

export const deleteMember = async (userId, member, dispatch) => {
  dispatch(deleteMemberStart());
  try {
    await axios.delete(`/api/v1/member/${userId}/delete/${member}`);
    dispatch(deleteMemberSuccess(member));
    getAllMember(userId, dispatch);
  } catch (err) {
    console.error(
      "Error fetching members:",
      err.response ? err.response.data : err.message
    );
    dispatch(deleteMemberFailed());
  }
};
export const updateMember = async (userId, memberId, updatedData, dispatch) => {
  dispatch(updateMemberStart());
  try {
    const res = await axios.put(
      `/api/v1/member/${userId}/update/${memberId}`,
      updatedData
    );
    dispatch(updateMemberSuccess(res.data));
    getAllMember(userId, dispatch);
  } catch (err) {
    console.error(
      "Error updating member:",
      err.response ? err.response.data : err.message
    );
    dispatch(updateMemberFailed());
    throw err;
  }
};
export const getRelation = async (userId, memberId_1, memberId_2, dispatch) => {
  dispatch(getRelationStart());
  try {
    const res = await axios.post(`/api/v1/member/relation/${userId}`, {
      memberId_1,
      memberId_2,
    });
    dispatch(getRelationSuccess(res.data.relation));
    toast.success(`Relation: ${res.data.relation}`);
  } catch (err) {
    console.error(
      "Error fetching relation:",
      err.response?.data || err.message
    );
    dispatch(getRelationFailed());
    toast.error("Failed to fetch relation.");
  }
};
