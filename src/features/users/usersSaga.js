import { call, put, takeLatest } from 'redux-saga/effects'
import { fetchRequest, fetchSuccess, fetchFailure } from './usersSlice'

const fetchUsersApi = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')

    if(!response.ok) {
        throw new Error('Ошибка HTTP: ' + response.status)
    }
    return await response.json()
}

function* handleFetchUsers() {
    try{
        const data = yield call(fetchUsersApi)
        yield put(fetchSuccess(data))
    } catch (error) {
        yield put(fetchFailure(error.message))
    }
}

export function* watchUsers() {
    yield takeLatest(fetchRequest.type, handleFetchUsers)
}