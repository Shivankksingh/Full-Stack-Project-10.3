import React, { useState } from "react";
import { request, getToken } from "../api";
import CommentForm from "./../components/CommentForm";

export default function PostCard({ post, onRefresh, onOpenProfile }) {
  const [commentsShown, setCommentsShown] = useState(false);
  const [comments, setComments] = useState([]);

  const toggleLike = async () => {
    try {
      await request(`/posts/${post._id}/like`, { method: "POST" });
      onRefresh && onRefresh();
    } catch (e) { console.error(e); }
  };

  const loadComments = async () => {
    try {
      const data = await request(`/posts/${post._id}`, { method: "GET" });
      setComments(data.comments || []);
      setCommentsShown(true);
    } catch (e) { console.error(e); }
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: 12, marginBottom: 8 }}>
      <div onClick={() => onOpenProfile(post.author.username)} style={{ cursor: "pointer" }}>
        <b>{post.author.name}</b> <small>@{post.author.username}</small>
      </div>
      <p>{post.text}</p>
      {post.imageUrl && <img src={post.imageUrl} alt="post" style={{ maxWidth: "100%" }} />}
      <div>
        <button onClick={toggleLike}>Like ({post.likeCount})</button>
        <button onClick={loadComments} style={{ marginLeft: 8 }}>Comments</button>
      </div>

      {commentsShown && (
        <div style={{ marginTop: 8 }}>
          {comments.map(c => (
            <div key={c._id} style={{ borderBottom: "1px solid #eee", padding: 6 }}>
              <b>{c.author.name}</b> <small>@{c.author.username}</small>
              <p>{c.text}</p>
            </div>
          ))}
          {getToken() ? <CommentForm postId={post._id} onAdded={() => loadComments()} /> : <p>Login to comment.</p>}
        </div>
      )}
    </div>
  );
}
