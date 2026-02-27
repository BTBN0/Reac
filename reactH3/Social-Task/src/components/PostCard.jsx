import { useDispatch } from "react-redux";
import { deletePost, toggleLike } from "../features/posts/postSlice";

export default function PostCard({ post }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-gray-900 p-4 rounded-2xl shadow space-y-3">
      <div>
        <h2 className="font-bold text-lg">{post.title}</h2>
        <p className="text-gray-300 mt-1">{post.body}</p>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => dispatch(toggleLike(post.id))}
          className="px-3 py-2 rounded-xl bg-red-500 hover:bg-red-600 transition"
        >
          ❤️ Like ({post.likes})
        </button>

        <button
          onClick={() => dispatch(deletePost(post.id))}
          className="px-3 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 transition"
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}
