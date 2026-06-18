import { useState } from 'react';
import type { Post, UpdatePostPayload } from '../api/postApi';
import { updatePost } from '../api/postApi';

interface PostCardProps {
  post: Post;
  onUpdated: (post: Post) => void;
}

export default function PostCard({ post, onUpdated }: PostCardProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(post.name);
  const [discription, setDiscription] = useState(post.discription);
  const [age, setAge] = useState(post.age);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSave() {
    const payload: UpdatePostPayload = {};
    if (name !== post.name) payload.name = name;
    if (discription !== post.discription) payload.discription = discription;
    if (age !== post.age) payload.age = age;

    if (Object.keys(payload).length === 0) {
      setEditing(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const { post: updated } = await updatePost(post._id, payload);
      onUpdated(updated);
      setEditing(false);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Failed to update post';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  function handleCancel() {
    setName(post.name);
    setDiscription(post.discription);
    setAge(post.age);
    setEditing(false);
    setError('');
  }

  return (
    <div className="post-card">
      {editing ? (
        <div className="post-edit-form">
          <div className="form-group">
            <label>Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input"
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={discription}
              onChange={(e) => setDiscription(e.target.value)}
              className="input"
              rows={3}
            />
          </div>
          <div className="form-group">
            <label>Age</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="input"
              min={1}
              max={150}
            />
          </div>
          {error && <p className="error-text">{error}</p>}
          <div className="post-card-actions">
            <button className="btn btn-primary" onClick={handleSave} disabled={loading}>
              {loading ? 'Saving…' : 'Save'}
            </button>
            <button className="btn btn-outline" onClick={handleCancel} disabled={loading}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="post-card-header">
            <h3 className="post-name">{post.name}</h3>
            <span className="post-age">Age: {post.age}</span>
          </div>
          <p className="post-description">{post.discription}</p>
          <div className="post-card-meta">
            <span className="post-date">
              {new Date(post.createdAt).toLocaleDateString()}
            </span>
            <button className="btn btn-outline btn-sm" onClick={() => setEditing(true)}>
              Edit
            </button>
          </div>
        </>
      )}
    </div>
  );
}
