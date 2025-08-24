import { useContext,useState } from "react";
import CardHeader from "./post/CardHeader";
import {useDisclosure,Input,Button} from "@heroui/react";
import { authContext } from "../context/authContext";
import  {deleteCommentApi, updateCommentApi} from "../services/commentsServie";
import { addToast } from "../utils/toast";
import CardDropdown from "./CardDropdown";
import ModalComponent from "./ModalComponent";

export default function Comment({ comment, getAllPosts }) {
   const {userData}= useContext(authContext)
   const {isOpen, onOpen, onOpenChange} = useDisclosure();
   const [isCommentDeleting, setIsCommentDeleting] = useState(false);
   const [isInUpdateMode, setisInUpdateMode] = useState(false);
   const [newCommentContent, setNewCommentContent] = useState(comment.content);
   const [isUpdating, setIsUpdating] = useState(false);


   async function handleDeleteComment(onClose) {
     setIsCommentDeleting(true);
     const response = await deleteCommentApi(comment._id);
     if (response.message === "success") {
       await getAllPosts();
       onClose();
       addToast({
         title: "comment deleted successfully",
         timeout: 2000,
         color: "success",
       });
     }
            setIsCommentDeleting(false);

   }
   
    async function handleUpdateComment() {
     setIsUpdating(true)     
     const response = await updateCommentApi(comment._id, newCommentContent);
     if (response.message === "success") {
       await getAllPosts();
      setisInUpdateMode(false)
     }
            setIsUpdating(false);

   }
  return (
    <div className="mb-4 pb-4 border-b border-gray-200 last:mb-0 last:pb-0 last:border-b-0" >
      <div className=" w-full h-16 items-center flex justify-between p-3">
        <CardHeader
          avatar={comment.commentCreator?.photo}
          header={comment.commentCreator?.name}
          subheader={comment.createdAt}
        />
        {
     comment.commentCreator._id == userData?._id && <CardDropdown setisInUpdateMode={setisInUpdateMode} onOpen={onOpen} />
   }
      </div>


      {
  isInUpdateMode ? (
      <div className="ps-12 pt-3">
      <Input value={newCommentContent} onChange={(e)=> setNewCommentContent(e.target.value)} variant="bordered" />
      <div className="mt-2 flex justify-end gap-2">
        <Button  onPress={() => setisInUpdateMode(false)}color="default" variant="bordered">
          Cancel
        </Button>
        <Button isLoading={isUpdating}  onPress={handleUpdateComment}color="primary">Update</Button>
      </div>
    </div>
  ) : (
       <p className="ps-12 pt-3">{comment.content}</p>

  )
}



     <ModalComponent isLoading={isCommentDeleting} 
     deleteFunction={handleDeleteComment} 
     isOpen={isOpen} 
     onOpenChange={onOpenChange} 
     title={"Delete Comment"} />
    </div>
  );
}
