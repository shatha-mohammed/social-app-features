import { useContext, useEffect, useState } from "react"
import {counterContext} from "../context/counterContext"
import { getAllPostsApi} from "../services/postsService"
import  LoadingScreen from './LoadingScreen'
import Posts from "../components/Posts"
import CreatePost from "../components/CreatePost"

export default function FeedPage() {

    const {counter , setCounter } = useContext(counterContext)
    const [posts , setPosts] = useState([])
    const [isLoading , setIsLoading] = useState(true)

    async function getAllPosts() {

        const data = await getAllPostsApi()
        setIsLoading(false)
        if (data.message == "success") {
            setPosts(data.posts)
        }
        
    }
    useEffect(()=> {
        getAllPosts()
    },[])

  return (
   <div className="grid gap-3 max-w-2xl mx-auto">
        <CreatePost getAllPosts={getAllPosts} />

  {
    isLoading ? <LoadingScreen /> :
  posts.map((post) => <Posts getAllPosts ={getAllPosts}callback={getAllPosts} key={post.id}  post={post} commentsLimit={1} />)
  }


</div>

  )
}
