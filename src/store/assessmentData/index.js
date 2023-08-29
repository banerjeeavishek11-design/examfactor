import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    assessmentsDataContainer: [],
};
    
const assessmentsDataSlice = createSlice({
    name: 'assessmentData',
    initialState,
    reducers: {
        showAssessmentsData(state, action) {
            state.assessmentsDataContainer = action.payload
            // console.log( 'reduxdatafromassessment',state.assessmentsDataContainer)
        }
    }
})

export const { showAssessmentsData } = assessmentsDataSlice.actions;

export default assessmentsDataSlice.reducer;

