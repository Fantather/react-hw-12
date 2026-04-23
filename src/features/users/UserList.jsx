import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchRequest } from './usersSlice'
import { fetchPostsRequest } from '../posts/postsSlice'

const UserList = () => {
  const dispatch = useDispatch()
  const { items, loading, error } = useSelector((state) => state.users)

  useEffect(() => {
    dispatch(fetchRequest())
  }, [dispatch])

  return (
    <div style={{ flex: 1, borderRight: '1px solid #ccc', padding: '20px' }}>
      <h2>Пользователи</h2>

      {loading && <p>Загрузка пользователей...</p>}
      {error && <p style={{ color: 'red' }}>Ошибка: {error}</p>}

      {!loading && !error && (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {items.map((user) => (
            <li 
              key={user.id} 
              onClick={() => dispatch(fetchPostsRequest(user.id))}
              style={{ 
                padding: '10px', 
                cursor: 'pointer', 
                borderBottom: '1px solid #eee' 
              }}
            >
              <strong>{user.name}</strong> — {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default UserList