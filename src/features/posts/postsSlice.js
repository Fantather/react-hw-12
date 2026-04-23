import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    items: [],
    loading: false,
    error: null
}

 
export const postsSlice = createSlice({
    name: 'posts',
    initialState,
    
    reducers: {
        fetchPostsRequest: (state) => {
            state.loading = true
            state.error = null
        },

        fetchPostsSuccess: (state, action) => {
            state.items = action.payload
            state.loading = false
            state.error = null
        },

        fetchPostsFailure: (state, action) => {
            state.loading = false
            state.error = action.payload
        },

        clearPosts: (state) => {
            state.items = []
        }
    }
})


export const {fetchPostsRequest, fetchPostsSuccess, fetchPostsFailure, clearPosts} = postsSlice.actions
export default postsSlice.reducer