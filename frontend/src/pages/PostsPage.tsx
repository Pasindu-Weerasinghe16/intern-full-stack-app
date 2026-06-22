import { useState, useEffect } from 'react';
import { getPosts, createPost } from '../api/postApi';
import type { Post } from '../api/postApi';
import PostCard from '../components/PostCard';
import { type FormEvent } from 'react';

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');

  const [name, setName] = useState('');
  const [discription, setDiscription] = useState('');
  const [age, setAge] = useState('');
  const [createError, setCreateError] = useState('');
  const [creating, setCreating] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    setLoading(true);
    setFetchError('');
    try {
      const data = await getPosts();
      setPosts(data);
    } catch {
      setFetchError('Failed to load posts.');
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setCreateError('');
    setCreating(true);
    try {
      const post = await createPost({ name, discription, age: Number(age) });
      setPosts((prev) => [post, ...prev]);
      setName('');
      setDiscription('');
      setAge('');
      setShowForm(false);
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'response' in err) {
        const axiosErr = err as { response?: { data?: { message?: string } } };
        setCreateError(axiosErr.response?.data?.message ?? 'Failed to create post');
      } else {
        setCreateError('Failed to create post');
      }
    } finally {
      setCreating(false);
    }
  }

  function handleUpdated(updated: Post) {
    setPosts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Posts</h1>
        <button className="btn btn-primary" onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'Cancel' : '+ New Post'}
        </button>
      </div>

      {showForm && (
        <div className="create-form-card">
          <h2>Create Post</h2>
          <form onSubmit={handleCreate} className="auth-form">
            <div className="form-group">
              <label>Name</label>
              <input
                className="input"
                placeholder="Post name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                className="input"
                placeholder="Write a description…"
                value={discription}
                onChange={(e) => setDiscription(e.target.value)}
                rows={3}
                required
              />
            </div>
            <div className="form-group">
              <label>Age</label>
              <input
                className="input"
                type="number"
                placeholder="e.g. 25"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                min={1}
                max={150}
                required
              />
            </div>
            {createError && <p className="error-text">{createError}</p>}
            <button type="submit" className="btn btn-primary" disabled={creating}>
              {creating ? 'Creating…' : 'Create Post'}
            </button>
          </form>
        </div>
      )}

      {loading && <p className="status-text">Loading posts…</p>}
      {fetchError && <p className="error-text">{fetchError}</p>}

      {!loading && !fetchError && posts.length === 0 && (
        <div className="empty-state">
          <p>No posts yet. Be the first to create one!</p>
        </div>
      )}

      <div className="posts-grid">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} onUpdated={handleUpdated} />
        ))}
      </div>
    </div>
  );
}
