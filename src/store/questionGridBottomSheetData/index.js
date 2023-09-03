import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    allQuestionsGridContainer: [],
    currentQuestionIndex: 0,
};

const masterDataSlice = createSlice({
    name: 'questionGridData',
    initialState,
    reducers: {
        storeQuestionGridData(state, action) {
            state.allQuestionsGridContainer = action.payload;
            console.log('reduxStoreDataFromQuestionGridData', state.allQuestionsGridContainer)
        },
        storeCurrentQuestionIndex(state, action) {
            state.currentQuestionIndex = action.payload;
            // console.log('reduxStorecurrentQuestionIndexData', state.currentQuestionIndex)
        },
    },
});

export const { storeQuestionGridData, storeCurrentQuestionIndex,} = masterDataSlice.actions;

export default masterDataSlice.reducer;