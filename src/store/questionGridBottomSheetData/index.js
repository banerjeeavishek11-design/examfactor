// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//     notAnsweredQuestionContainer: []
// }

// const questionGrisBottomSheetSlice = createSlice({
//     name: 'questionGridData',
//     initialState,
//     reducers: {
//         storeQuestionGridData(state, action) {
//             state.notAnsweredQuestionContainer = action.payload
//             console.log('reduxStoreDataFromQuestionGridData', state.notAnsweredQuestionContainer)
//         }
//     }
// })


// export const { storeQuestionGridData } = questionGrisBottomSheetSlice.actions;
// export default questionGrisBottomSheetSlice.reducer;


import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    allQuestionsGridContainer: [],
    currentQuestionIndex: 0,
    // saveAndNextAnswerData: [],
    saveAndnextMarkedForreviewData: [],
    markedForReviewData: [],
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
            // console.log('reduxStoresaveAndnextMarkedForreviewData', state.saveAndnextMarkedForreviewData)
        },
        storeMarkedForReviewAndNextData(state, action) {
            state.markedForReviewData = action.payload
            // console.log('reduxStorecurrentQuestionIndexData', state.markedForReviewData)
        },

    },
});

export const { storeQuestionGridData, storeCurrentQuestionIndex, storeSaveAndMarkedForReviewData, storeMarkedForReviewAndNextData, } = masterDataSlice.actions;

export default masterDataSlice.reducer;