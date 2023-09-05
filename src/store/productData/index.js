import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    productsDataContainer: []
};

const productsDataSlice = createSlice({
    name: 'productData',
    initialState,
    reducers: {
        showProductsData(state, action) {
            state.productsDataContainer = action.payload
            // console.log('reduxdatafromproduct', state.productsDataContainer)
        }

    }
})

export const { showProductsData } = productsDataSlice.actions;

export default productsDataSlice.reducer;
