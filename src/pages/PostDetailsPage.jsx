import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import getSinglePostsApi from '../services/postsService'
import Posts from '../components/Posts'
import LoadingScreen from './LoadingScreen'


export default function PostDetailsPage() {
  const [post, setPost] = useState(null)
  const { id } = useParams()

  async function getSinglePost() {
    const response = await getSinglePostsApi(id)
    console.log(response)
    if (response.message == "success") {
      setPost(response.post)
    }
  }

  useEffect(() => {
    getSinglePost()
  }, [])

  return (
    <div className='max-w-3xl mx-auto'>
      {post ? <Posts post={post} /> : <LoadingScreen />}
    </div>
  )
}

