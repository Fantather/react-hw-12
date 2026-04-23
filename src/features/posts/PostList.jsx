import React from 'react'
import { useSelector } from 'react-redux'

const PostList = () => {
  const { items, loading, error } = useSelector((state) => state.posts)

  return (
    <div style={{ flex: 2, padding: '20px' }}>
      <h2>Последние посты</h2>

      {/* Индикация загрузки (сработает, когда кликнем на пользователя) */}
      {loading && <p>Загрузка постов и комментариев (имитация параллельных запросов)...</p>}
      
      {/* Ошибка */}
      {error && <p style={{ color: 'red' }}>Ошибка: {error}</p>}

      {/* Если загрузки нет и массив пустой — просим выбрать пользователя */}
      {!loading && !error && items.length === 0 && (
        <p>Выберите пользователя слева, чтобы увидеть его посты</p>
      )}

      {/* Отрисовка постов */}
      {!loading && !error && items.length > 0 && (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {items.map((post) => (
            <li 
              key={post.id} 
              style={{ 
                marginBottom: '20px', 
                padding: '15px', 
                border: '1px solid #ddd', 
                borderRadius: '8px' 
              }}
            >
              <h3 style={{ marginTop: 0 }}>{post.title}</h3>
              <p>{post.body}</p>
              
              <span style={{ 
                backgroundColor: '#e0e0e0', 
                padding: '5px 10px', 
                borderRadius: '15px', 
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
                Комментариев: {post.commentsCount}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default PostList