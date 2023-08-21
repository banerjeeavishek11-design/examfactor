import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    chooseMyGoalDataContainer: []
};

const myGoalDataSlice = createSlice({
    name: 'myGoalData',
    initialState,
    reducers: {
        showStudentSelectedGoalData(state, action) {
            state.chooseMyGoalDataContainer = action.payload
            // console.log('chooseMyGoalDataContainer',state.chooseMyGoalDataContainer)
        }
    }
})

export const { showStudentSelectedGoalData } = myGoalDataSlice.actions;
 
export default myGoalDataSlice.reducer;