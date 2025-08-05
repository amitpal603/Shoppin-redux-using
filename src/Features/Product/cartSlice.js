import {createSlice} from '@reduxjs/toolkit'

const initialState = {
        loader: false,
        ProductList : [],
        cartList : [],
        wishList : []
}

export const CartSlice = createSlice({
    name : 'cart',
    initialState,
    reducers:{

    }

})