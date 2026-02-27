import { useState } from "react";
import { useDispatch } from "react-redux";
import { addPost } from "../features/posts/postSlice";

export default function CreatePostForm() {
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const newPost = {
      id: Date.now(),
      title,
      body,
      likes: 0,
      createdAt: Date.now(),
    };

    dispatch(addPost(newPost));

    setTitle("");
    setBody("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-900 p-4 rounded-2xl shadow space-y-4"
    >
      <input
        type="text"
        placeholder="Post title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 outline-none focus:border-white"
      />

      <textarea
        placeholder="Post body..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
        className="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 outline-none focus:border-white"
      />

      <button className="w-full py-3 bg-white text-black rounded-xl font-semibold hover:bg-gray-200 transition">
        Create Post
      </button>
    </form>
  );
}
