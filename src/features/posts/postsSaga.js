import { fetchPostsFailure, fetchPostsRequest, fetchPostsSuccess } from "./postsSlice"
import { call, put, all, takeLatest } from "redux-saga/effects"

const fetchPostsApi = async (userId) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
    if(!response.ok) throw new Error("Ошибка при загрузке постов")
    return await response.json()
}

const fetchCommentsApi = async (postId) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
    if (!response.ok) throw new Error('Ошибка при загрузке комментариев')
    return await response.json()
}

// Workers
function* handleFetchPosts(action) {
    try{
        const userId = action.payload

        const allPosts = yield call(fetchPostsApi, userId)
        const topFivePosts = allPosts.slice(0, 5) // В задании попросили только 5 постов

        const commentsCalls = topFivePosts.map(post => call(fetchCommentsApi, post.id))
        const commentsResponses = yield all(commentsCalls)

        // Создаю новые объекты, с количеством комментариев
        const postsWithCommentsCount = topFivePosts.map((post, index) => {
                return {
                    ...post,
                    commentsCount: commentsResponses[index].length
                }
            }
        )

        yield put(fetchPostsSuccess(postsWithCommentsCount))
    } catch (error) {
        yield put(fetchPostsFailure(error.message))
    }   
}

export function* watchPosts() {
    yield takeLatest(fetchPostsRequest.type, handleFetchPosts)
}