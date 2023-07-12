import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    assessmentsDataContainer: [],
};

const assessmentsDataSlice = createSlice({
    name: 'assessmentsData',
    initialState,
    reducers: {
        showAssessmentsData(state, action) {
            state.assessmentsDataContainer = action.payload
            // console.log( 'reduxdata',state.assessmentsDataContainer)
        }
    }
})

export const { showAssessmentsData } = assessmentsDataSlice.actions;

export default assessmentsDataSlice.reducer;