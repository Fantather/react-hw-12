import { createSlice } from "@reduxjs/toolkit"


const initialState = {
    items: [],
    loading: false,
    error: null     // Текст ошибки
}

export const usersSlice = createSlice({
    name: 'users',
    initialState,
    
    reducers:{
        fetchRequest: (state) => {
            state.loading = true
            state.error = null
        },

        fetchSuccess: (state, action) => {
            state.loading = false
            state.error = null
            state.items = action.payload
        },

        fetchFailure: (state, action) => {
            state.loading = false
            state.error = action.payload
        },

        clearData: (state) => {
            state.items = []
        }
    }
})

export const { fetchRequest, fetchSuccess, fetchFailure, clearData} = usersSlice.actions

export default usersSlice.reducer