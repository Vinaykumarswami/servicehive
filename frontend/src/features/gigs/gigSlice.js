import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchGigs = createAsyncThunk(
  "gigs/fetchGigs",
  async (search = "") => {
    const res = await api.get(`/gigs?search=${search}`);
    return res.data;
  }
);

const gigSlice = createSlice({
  name: "gigs",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGigs.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchGigs.fulfilled, (state, action) => {
        state.loading = false;
        state.list = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(fetchGigs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.list = [];
      });
  },
});

export default gigSlice.reducer;
