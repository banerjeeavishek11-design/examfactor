import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  subjectName: '',
};

const scholarshipSubjectSlice = createSlice({
  name: 'scholarshipSubject',
  initialState,
  reducers: {
    setSubjectName(state, action) {
      state.subjectName = action.payload;
    },
  },
});

export const { setSubjectName } = scholarshipSubjectSlice.actions;

export default scholarshipSubjectSlice.reducer;
