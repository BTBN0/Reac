import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PostDetail() {
  const { id } = useParams();
  const posts = useSelector((state) => state.posts.list);

  const post = posts.find((p) => String(p.id) === String(id));

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-950 text-white p-6">
        <div className="max-w-2xl mx-auto space-y-4">
          <p className="text-red-400">Post олдсонгүй 😢</p>
          <Link className="text-blue-400 underline" to="/">
            ⬅ Home руу буцах
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-2xl mx-auto space-y-4">
        <Link className="text-blue-400 underline" to="/">
          ⬅ Home
        </Link>

        <div className="bg-gray-900 p-4 rounded-2xl shadow space-y-2">
          <h1 className="text-xl font-bold">{post.title}</h1>
          <p className="text-gray-300">{post.body}</p>
        </div>
      </div>
    </div>
  );
}
