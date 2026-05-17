import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedEvent: null,
  bookings: [],
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setSelectedEvent: (state, action) => {
      state.selectedEvent = action.payload;
    },
    addBooking: (state, action) => {
      state.bookings.push(action.payload);
    },
  },
});

export const { setSelectedEvent, addBooking } = bookingSlice.actions;
export default bookingSlice.reducer;