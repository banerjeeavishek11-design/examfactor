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
    saveAndNextContainer: [],
};

const masterDataSlice = createSlice({
    name: 'questionGridData',
    initialState,
    reducers: {
        showCategoriesList(state, action) {
            state.saveAndNextContainer = action.payload;
            // console.log('reduxStoreDataFromQuestionGridData', state.saveAndNextContainer)
        },

    },
});

export const { showCategoriesList } = masterDataSlice.actions;

export default masterDataSlice.reducer;