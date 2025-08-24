import Comment from "./Comment";
import CardHeader from './post/CardHeader';
import PostBody from './post/PostBody';
import PostFooter from './post/PostFooter';
import PostActions from './post/PostActions';
import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button , Input,   Modal, ModalContent, ModalHeader, ModalBody, ModalFooter,  useDisclosure, } from "@heroui/react";
import { useState, useContext} from "react";
import { addComment } from "../services/commentsServie";
import { authContext } from "../context/authContext"; 
import { deletePostsApi } from '../services/postsService';
import { addToast } from "../utils/toast";
import ModalComponent from "./ModalComponent";
import CardDropdown from "./CardDropdown";


export default function Posts({post, commentsLimit , callback, getAllPosts}) {
  const [visibleComments, setVisibleComments] = useState(2)
  const [isLoading, setIsLoading] = useState(false)
  const [commentContent, setCommentContent] = useState("");
  const [isCommentSubmiting, setCommentSubmiting] = useState(false)
  const {userData} = useContext(authContext);
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const [isPostDeleting, setIsPostDeleting] = useState(false);

   function handleLoadMoreComments() {
    setIsLoading(true)
    setTimeout(() => {
      setVisibleComments(visibleComments + 2)
      setIsLoading(false)
    }, 200)
  }

   async function handleCommentSubmit() {
    setCommentSubmiting(true)
    const response = await addComment(commentContent, post.id);
    setCommentSubmiting (false)
     setCommentContent("");
    callback()
  }
 async function handleDeletePosts(onClose) {
  setIsPostDeleting(true);
  const response = await deletePostsApi(post._id);
  if (response.message === "success") {
    await getAllPosts();
    setIsPostDeleting(false);
    onClose();
    addToast({
      title: "Post deleted successfully",
      timeout: 2000,
      color: "success",
    });
  }
}

  return (
   <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5">
      <div className="w-full h-16 items-center flex justify-between">
        <CardHeader avatar={post.user.photo} header={post.user.name} subheader={post.createdAt} />
   {
      post.user._id == userData?._id && <CardDropdown onOpen={onOpen} />
   }
      </div>
       < PostBody caption={post.body} image={post.image} />
       < PostFooter numOfComments={post.comments.length} />
       < PostActions postId={post.id } />

       <div className="flex my-4">
        <Input
          value={commentContent}
          onChange={(e) => setCommentContent(e.target.value)}
          variant="bordered"
          placeholder="Comment..."
          endContent={
           
             <Button isLoading={isCommentSubmiting}
    variant="light"
    radius="full"
    className="min-w-0 px-2 h-auto bg-transparent hover:bg-transparent shadow-none"
    isDisabled={!commentContent.trim()}
    onPress={handleCommentSubmit}
  >
    Send
  </Button>
          }
        />
      </div>
      {post.comments.slice(0,commentsLimit ??visibleComments ).map((comment)=> <Comment getAllPosts={getAllPosts} key={comment._id} comment={comment} /> )}   
   {post.comments.length > visibleComments && !commentsLimit &&  <Button
        isLoading={isLoading}
        onPress={handleLoadMoreComments}
        className="mx-auto block"
        variant="faded"
      >
         more comments
      </Button>}

     <ModalComponent isLoading={isPostDeleting} 
     deleteFunction={handleDeletePosts}
      isOpen={isOpen} 
      onOpenChange={onOpenChange} 
      title={"Delete Post"} />

    </div>

  )
}
