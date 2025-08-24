import React from 'react'

export default function PostFooter({numOfComments}) {
  return (
      <div className="w-full h-8 flex items-center px-3 my-3">
        <div className="bg-blue-500 w-10 h-5 rounded-full flex items-center justify-center">
          <svg className="w-3 h-3 fill-current text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M2 10a8 8 0 1116 0A8 8 0 012 10zm9-3H9v4h4v-2h-2V7z" />
          </svg>
        </div>
        <div className="bg-red-500 w-5 h-5 rounded-full flex items-center justify-center -ml-1">
          <svg className="w-3 h-3 fill-current text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16z" />
          </svg>
        </div>
        <div className="w-full flex justify-between">
          <p className="ml-3 text-gray-500">{numOfComments} comment</p>
        </div>
      </div>

  )
}
