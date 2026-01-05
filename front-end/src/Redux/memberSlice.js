import { createSlice } from "@reduxjs/toolkit";

const memberSlice = createSlice({
  name: "member",
  initialState: {
    list: [],
    isFetching: false,
    error: false,
    isUpdating: false,
    updateError: false,
    relation: null,
    relationError: false,
  },
  reducers: {
    getMemberStart: (state) => {
      state.isFetching = true;
    },
    getMemberSuccess: (state, action) => {
      state.isFetching = false;
      state.list = action.payload;
    },
    getMemberFailed: (state) => {
      state.isFetching = false;
      state.error = true;
    },
    addMemberStart: (state) => {
      state.isFetching = true;
      state.error = false;
    },
    addMemberSuccess: (state, action) => {
      state.loading = false;
      state.list.push(action.payload);
    },
    addMemberFailed: (state) => {
      state.isFetching = false;
      state.error = true;
    },
    deleteMemberStart: (state) => {
      state.isFetching = true;
    },
    deleteMemberSuccess: (state, action) => {
      state.isFetching = false;
      state.list = state.list.filter((member) => member._id !== action.payload);
    },
    deleteMemberFailed: (state) => {
      state.isFetching = false;
      state.error = true;
    },
    updateMemberStart: (state) => {
      state.isUpdating = true;
      state.updateError = false;
    },
    updateMemberSuccess: (state, action) => {
      state.isUpdating = false;
      const index = state.list.findIndex(
        (member) => member._id === action.payload._id
      );
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    updateMemberFailed: (state) => {
      state.isUpdating = false;
      state.updateError = true;
    },
    getRelationStart: (state) => {
      state.relation = null;
      state.relationError = false;
    },
    getRelationSuccess: (state, action) => {
      state.relation = action.payload;
    },
    getRelationFailed: (state) => {
      state.relationError = true;
    },
  },
});

export const {
  getMemberStart,
  getMemberSuccess,
  getMemberFailed,
  addMemberStart,
  addMemberSuccess,
  addMemberFailed,
  deleteMemberFailed,
  deleteMemberStart,
  deleteMemberSuccess,
  updateMemberFailed,
  updateMemberStart,
  updateMemberSuccess,
  getRelationFailed,
  getRelationStart,
  getRelationSuccess,
} = memberSlice.actions;
export default memberSlice.reducer;
