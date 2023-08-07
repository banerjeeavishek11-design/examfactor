import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    allQuestionsGridContainer: [],
    currentQuestionIndex: 0,
    saveAndnextMarkedForreviewData: [],
    markedForReviewData: [],
    saveAndNextData: [],
};

const masterDataSlice = createSlice({
    name: 'questionGridData',
    initialState,
    reducers: {
        storeQuestionGridData(state, action) {
            state.allQuestionsGridContainer = action.payload;
            // console.log('reduxStoreDataFromQuestionGridData', state.allQuestionsGridContainer)
        },
        storeCurrentQuestionIndex(state, action) {
            state.currentQuestionIndex = action.payload;
            // console.log('reduxStorecurrentQuestionIndexData', state.currentQuestionIndex)
        },
        storeSaveAndMarkedForReviewData(state, action) {
            state.saveAndnextMarkedForreviewData.push(action.payload)
            console.log('reduxStoresaveAndnextMarkedForreviewData', state.saveAndnextMarkedForreviewData)
        },
        storeMarkedForReviewAndNextData(state, action) {
            state.markedForReviewData = action.payload
            // console.log('reduxStorecurrentQuestionIndexData', state.markedForReviewData)
        },
        // storeSaveAndNextData(state, action) {
        //     state.saveAndNextData.push(action.payload) 
        //     // console.log('reduxStoresaveAndNextData', state.saveAndNextData)
        // }

    },
});

export const { storeQuestionGridData, storeCurrentQuestionIndex, storeSaveAndMarkedForReviewData, storeMarkedForReviewAndNextData,storeSaveAndNextData } = masterDataSlice.actions;

export default masterDataSlice.reducer;