
import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function PostActions({ postId }) {
  const navigate = useNavigate()

  return (
    <div className="grid grid-cols-3 justify-items-center w-full px-5 my-3 border-t border-divider pt-4">
      <button className="flex flex-row justify-center items-center w-fit space-x-3">
        <svg xmlns="http://www.w3.org/2000/svg" width={27} height={27} viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M11 9l1.2-5a2 2 0 0 1 3.9.8L15 9h5a2 2 0 0 1 2 2v3a4 4 0 0 1-4 4h-6a3 3 0 0 1-2.8-2L9 14H7v-4h2.5l1.5-1z" />
        </svg>
        <span className="font-semibold text-lg text-gray-600">Like</span>
      </button>

      <button
        onClick={() => navigate("/post-details/" + postId)}
        className="flex flex-row justify-center items-center w-fit space-x-3"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width={27} height={27} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M21 15a4 4 0 0 1-4 4H8l-4 3v-3a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h13a4 4 0 0 1 4 4v8z"/>
        </svg>
        <span className="font-semibold text-lg text-gray-600">Comment</span>
      </button>

      <button className="flex flex-row justify-center items-center w-fit space-x-3">
        <svg xmlns="http://www.w3.org/2000/svg" width={27} height={27} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M4 12l16-8-8 16-1.5-6.5L4 12z"/>
        </svg>
        <span className="font-semibold text-lg text-gray-600">Share</span>
      </button>
    </div>
  )
}
