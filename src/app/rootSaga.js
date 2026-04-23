import { all, fork } from 'redux-saga/effects'

import { watchUsers } from '../features/users/usersSaga'
import { watchPosts } from '../features/posts/postsSaga'

export function* rootSaga() {
    yield all([
        fork(watchUsers),
        fork(watchPosts)
    ])
}