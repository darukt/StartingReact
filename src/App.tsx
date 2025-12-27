import { useState } from 'react'
import './App.css'

interface Post{
  id: number,
  title: string,
  likes: number,
  dislikes: number,
  saved: boolean,
  comments: string[],
  isEditing: boolean,
}

function App() {
  const [filter, setFilter] = useState('all')
  const [posts, setPosts] = useState<Post[]>([
    { id: 1,
      title: 'First Post',
      likes: 0,
      dislikes: 0,
      saved: false,
      comments: [],
      isEditing: false,
    },
  ])
  const updatePost = (id: number, newData: Partial<Post>) => {
    setPosts(posts.map(p => p.id === id ? { ...p, ...newData } : p))
  }
  const filteredPosts = posts.filter(p => {
    if(filter === 'liked') return p.likes > p.dislikes
    if(filter === 'saved') return p.saved
    return true;
  }
  )
  return (
    <>
      <div>
        <h1>Posts</h1>
          <select onChange={e => setFilter(e.target.value)} value={filter}>
            <option value="all">All</option>
            <option value="liked">Liked</option>
            <option value="saved">Saved</option>
          </select>
          {filteredPosts.map(p => (
            <div key={p.id}>
              {p.isEditing ? (
              <input 
              type="text"
              value={p.title}
              onChange={e => updatePost(p.id, {title: e.target.value})}
              ></input>
              ): 
  <h2 onDoubleClick={() =>
    updatePost(p.id, { isEditing: true })
  }>
    {p.title}
  </h2>}
              <p>Likes: {p.likes}</p>
              <p>Dislikes: {p.dislikes}</p>
              <button onClick={() => updatePost(p.id, { likes: p.likes + 1 })}>Like</button>
              <button onClick={() => updatePost(p.id, { dislikes: p.dislikes + 1 })}>Dislike</button>
              <button onClick={() => updatePost(p.id, { saved: !p.saved })}>{p.saved ? 'Unsave' : 'Save'}</button>
              <input
            placeholder="Comment"
            onKeyDown={e => {
              if (e.key === 'Enter' && e.currentTarget.value) {
                updatePost(p.id, {
                  comments: [...p.comments, e.currentTarget.value]
                })
                e.currentTarget.value = ''
              }
            }}
          />

          {p.comments.map((c, i) => (
            <p key={i}>💬 {c}</p>
          ))}
            </div>
            
          ))}
          <div>
          

          </div>
        </div>
    </>
  )
}
export default App
