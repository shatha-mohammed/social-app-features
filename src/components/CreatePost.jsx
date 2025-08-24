import { useState } from "react";
import { addPostsApi } from "../services/postsService";

export default function CreatePost({ getAllPosts }) {
  const [showForm, setShowForm] = useState(false);
  const [caption, setCaption] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isPostSubmitting, setIsPostSubmitting] = useState(false);

  async function handleCreatePostSubmit(e) {
    e.preventDefault();

    if (caption.trim() === "" && imageFile == null) {
      return;
    }

    const formData = new FormData();

    if (caption) {
      formData.append("body", caption);
    }

    if (imageFile) {
      formData.append("image", imageFile);
    }

    
      setIsPostSubmitting(true);
      const response = await addPostsApi(formData);
      handleRemoveImage();
      await getAllPosts()
      setIsPostSubmitting(false);
           setCaption("");

    }
  

  function handleFileInputChange(e) {
    
    if (e.target.files[0]) {
      setImageFile(e.target.files[0]);
      setImagePreview(URL.createObjectURL(e.target.files[0]));
    }
  }

  function handleRemoveImage() {
    setImageFile(null);
    setImagePreview("");
    document.querySelector("#fileInput").value = "";
  }

   return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      {showForm ? 
       <form onSubmit={handleCreatePostSubmit} className="space-y-4">
          {/* Caption Input */}
          <div>
            <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
             autoFocus
              placeholder="What's on your mind?"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              rows="3"
            />
          </div>

          {/* Image Preview */}
         {
           imagePreview &&  <div className="relative">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full max-h-64 object-cover rounded-lg"
            />
            <button 
            onClick={handleRemoveImage}
            type="button"
            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
         }

          {/* Error Message */}
          {false && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg">
              Error
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {/* Image Upload Button */}
              <label className="cursor-pointer text-gray-600 hover:text-blue-600 transition duration-200">
                <input
                 onChange={handleFileInputChange} 
                 id= "fileInput"
                 type="file" 
                 accept="image/*" 
                 className="hidden"
                  />

                <div className="flex items-center space-x-2">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4-4m0 0l4-4m-4 4h12"
                    />
                  </svg>
                  <span className="text-sm font-medium">Photo</span>
                </div>
              </label>
            </div>
            <button
    onClick={() => setShowForm(false)}
    type="button"
    className="px-4 py-2 text-gray-600 hover:text-gray-800 transition duration-200"
  >
    Cancel
  </button>

  {/* Submit Button */}
  <button
  disabled={(caption.trim() == " && imageFile == null")|| isPostSubmitting}
    type="submit"
    className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
  
  >
    {isPostSubmitting ? ( 
      <span className="flex items-center space-x-2">
        <svg
          className="animate-spin h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          />
        </svg>
        <span>Posting...</span>
      </span>
    ) : (
      "Post"
    )}
  </button>
          </div>
        </form>
        :
        <button
        onClick={() => setShowForm(true)}
         className="w-full cursor-pointer text-left text-gray-500 hover:text-gray-700 bg-gray-100 p-3 rounded-lg">
          What's on your mind? Share a post...
        </button>
}
</div>
      );
};


