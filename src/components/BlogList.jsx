import React from 'react'
import Blog from './Blog'

const BlogList = ({blogPosts}) => {
    console.log(blogPosts)

    let blogs = blogPosts.map((blogPost) => {
        return (
            <Blog key={blogPost.id} blogPost={blogPost} />
        )
    })
  return (
    <div className='grid grid-cols-4 gap-4'>
        {blogs}
    </div>
  )
}

export default BlogList