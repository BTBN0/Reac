import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../features/posts/postSlice";
import CreatePostForm from "../components/CreatePostForm";
import PostCard from "../components/PostCard";

export default function Home() {
    const dispatch = useDispatch();
    const { list, loading, error } = useSelector((state) => state.posts);

    useEffect(() => {
        dispatch(fetchPosts());
    }, [dispatch]);

    return (
        <div className="min-h-screen bg-gray-950 text-white p-6">
            <div className="max-w-3xl mx-auto space-y-6">
                <h1 className="text-2xl font-bold">🏠 Home</h1>

                <CreatePostForm />

                {loading && (
                    <div className="text-center mt-6">
                        <div className="w-10 h-10 border-4 border-gray-700 border-t-white rounded-full animate-spin mx-auto"></div>
                    </div>
                )}

                {error && <p className="text-red-400">{error}</p>}

                {!loading && list.length === 0 && (
                    <p className="text-gray-400 text-center">Post байхгүй байна 😢</p>
                )}

                <div className="space-y-4">
                    {list.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
            </div>
        </div>
    );
}
