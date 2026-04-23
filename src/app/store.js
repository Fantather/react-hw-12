import { configureStore } from '@reduxjs/toolkit'
import createSagaMiddleware from 'redux-saga'
import usersReducer from '../features/users/usersSlice'
import postsReducer from '../features/posts/postsSlice'
import { rootSaga } from './rootSaga'


const sagaMiddleware = createSagaMiddleware()

export const store = configureStore({
   reducer: {
    users: usersReducer,
    posts: postsReducer
   },

   middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware)
})

sagaMiddleware.run(rootSaga)