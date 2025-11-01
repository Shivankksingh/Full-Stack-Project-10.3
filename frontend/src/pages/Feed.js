import React, { useEffect, useState } from "react";
import { request, getToken } from "../api";
import PostForm from "../components/PostForm";
import PostCard from "../components/PostCard";

export default function Feed({ onOpenProfile }) {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const data = await request("/posts", { method: "GET" });
      setPosts(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => { fetchPosts(); }, []);

  return (
    <div>
      <h3>Feed</h3>
      {getToken() && <PostForm onPosted={fetchPosts} />}
      <div>
        {posts.map(p => <PostCard key={p._id} post={p} onRefresh={fetchPosts} onOpenProfile={onOpenProfile} />)}
      </div>
    </div>
  );
}
