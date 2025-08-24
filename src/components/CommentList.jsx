// import React, { useEffect, useState } from "react";
// import Comment from "./Comment";

// export default function CommentList({
//   comments = [],
//   getImageUrl,
//   initialCount = 1,
//   step = 3,
//   showLoadMore = true, 
// }) {
//   const [visibleCount, setVisibleCount] = useState(initialCount);

//   useEffect(() => {
//     setVisibleCount(initialCount);
//   }, [comments, initialCount]);

//   const total = comments.length;
//   const start = Math.max(0, total - visibleCount);
//   const visible = comments.slice(start);

//   const canLoadMore = showLoadMore && step > 0 && visibleCount < total;

//   return (
//     <div className="mt-3 space-y-2">
//       {visible.map((c) => (
//         <Comment
//           key={c._id}
//           comment={{
//             ...c,
//             commentCreator: {
//               ...c.commentCreator,
//               photo: getImageUrl?.(c?.commentCreator?.photo),
//             },
//           }}
//         />
//       ))}

      
//       {(canLoadMore || (showLoadMore && visibleCount > initialCount)) && (
//         <div className="flex gap-3 mt-1">
//           {canLoadMore && (
//             <button
//               onClick={() => setVisibleCount((n) => Math.min(total, n + step))}
//               className="text-sm text-blue-600"
//             >
//               عرض المزيد ({Math.max(0, total - visibleCount)})
//             </button>
//           )}

//           {canLoadMore && (
//             <button
//               onClick={() => setVisibleCount(total)}
//               className="text-sm text-blue-600"
//             >
//               عرض الكل
//             </button>
//           )}

//           {showLoadMore && visibleCount > initialCount && (
//             <button
//               onClick={() => setVisibleCount(initialCount)}
//               className="text-sm text-blue-600"
//             >
//               إخفاء
//             </button>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }
