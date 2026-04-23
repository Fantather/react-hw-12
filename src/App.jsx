import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import UserList from './features/users/UserList'
import PostList from './features/posts/PostList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <UserList />
      <PostList />
    </div>
  )
}

export default App
