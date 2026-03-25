import React, { useState, useEffect, use } from 'react'
import axios from 'axios'


const feed = () => {
const [posts, setposts] = useState([
    {
        id: 1,
        image: 'https://imgs.search.brave.com/ZTknXDMFJSP0q2gLWRz5ftWt5w8YWVJD6ujLiPlJjYQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy9k/L2QyL0ZhbHNlX1N1/bnJpc2UuanBn',
        caption: 'Beautiful sunrise!',
    }
])

useEffect(() => { 

    axios.get('http://localhost:3000/post' )
    .then((res) => {
        
        setposts(res.data.posts)
    })
}, [])


  return (
    <section className='feed-section'>
    
        {
            posts.length > 0 ? (
                posts.map((post) => (
                    <div key={post.id} className='post-card'>
                        <img src={post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                ))
            ) : (
                <p>No posts available.</p>
            )
        }

    </section>
  )
}

export default feed