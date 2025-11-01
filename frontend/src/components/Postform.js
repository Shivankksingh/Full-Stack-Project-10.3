import React, { useState } from "react";
import { request } from "../api";

export default function PostForm({ onPosted }) {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData();
      form.append("text", text);
      if (file) form.append("image", file);
      await request("/posts", { method: "POST", body: form });
      setText(""); setFile(null);
      onPosted && onPosted();
    } catch (e) {
      setErr(e.error || "Could not create post");
    }
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: 16 }}>
      <textarea placeholder="What's happening?" value={text} onChange={e => setText(e.target.value)} rows={3} /><br/>
      <input type="file" accept="image/*" onChange={e => setFile(e.target.files[0])} /><br/>
      <button type="submit">Post</button>
      {err && <p style={{ color: "red" }}>{err}</p>}
    </form>
  );
}
