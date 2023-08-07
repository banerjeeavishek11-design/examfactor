import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    chooseMyGoalDataContainer: []
};

const myGoalDataSlice = createSlice({
    name: 'myGoalData',
    initialState,
    reducers: {
        showMyGoalData(state, action) {
            state.chooseMyGoalDataContainer = action.payload
        }
    }
})

export const { showMyGoalData } = myGoalDataSlice.actions;

export default myGoalDataSlice.reducer;