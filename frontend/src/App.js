import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const API = "https://notes-backend-oz2w.onrender.com/notes";

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setNotes(res.data);
      setError("");
    } catch (err) {
      setError("Failed to fetch notes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Auto clear messages
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError("");
        setSuccess("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  const addNote = async () => {
    if (!title.trim() || !content.trim()) {
      setError("Title and content are required!");
      return;
    }

    try {
      await axios.post(API, { title, content });
      setTitle("");
      setContent("");
      setSuccess("Note created successfully!");
      setError("");
      fetchNotes();
    } catch (err) {
      setError("Failed to add note");
    }
  };

  const updateNote = async () => {
    if (!title.trim() || !content.trim()) {
      setError("Title and content are required!");
      return;
    }

    try {
      await axios.put(`${API}/${editingId}`, { title, content });
      setTitle("");
      setContent("");
      setEditingId(null);
      setSuccess("Note updated successfully!");
      setError("");
      fetchNotes();
    } catch (err) {
      setError("Failed to update note");
    }
  };

  const deleteNote = async (id) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      try {
        await axios.delete(`${API}/${id}`);
        setSuccess("Note deleted successfully!");
        fetchNotes();
      } catch (err) {
        setError("Failed to delete note");
      }
    }
  };

  const startEditing = (note) => {
    setEditingId(note._id);
    setTitle(note.title);
    setContent(note.content);
    setSuccess("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
    setError("");
    setSuccess("");
  };

  const formatDate = (id) => {
    // Using timestamp from ObjectId (first 4 bytes = timestamp)
    const timestamp = parseInt(id.substring(0, 8), 16) * 1000;
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1>Notes App</h1>
        <p>Create, Read, Update, and Delete your notes</p>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="form-container">
        <h2>
          {editingId ? "Edit Note" : "Create New Note"}
        </h2>
        
        <input
          type="text"
          placeholder="Enter note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="title-input"
        />

        <textarea
          placeholder="Write your amazing content here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="content-input"
          rows="5"
        />

        <div className="button-group">
          {editingId ? (
            <>
              <button onClick={updateNote} className="btn btn-update">
                Update Note
              </button>
              <button onClick={cancelEditing} className="btn btn-cancel">
                Cancel
              </button>
            </>
          ) : (
            <button onClick={addNote} className="btn btn-create">
              Create Note
            </button>
          )}
        </div>
      </div>

      <div className="notes-container">
        <div className="notes-header">
          <h2>Your Notes Collection</h2>
          <div className="note-count">{notes.length} {notes.length === 1 ? 'Note' : 'Notes'}</div>
        </div>
        
        {loading && (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Loading your notes...</p>
          </div>
        )}

        {!loading && notes.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <p>No notes yet! Create your first note above ✨</p>
            <small>Your amazing ideas are waiting to be written!</small>
          </div>
        )}

        <div className="notes-grid">
          {notes.map((note, index) => (
            <div key={note._id} className="note-card" style={{
              animation: `fadeInUp 0.4s ease-out ${index * 0.05}s both`
            }}>
              <div className="note-header">
                <h3>{note.title}</h3>
                <div className="note-actions">
                  <button
                    onClick={() => startEditing(note)}
                    className="icon-btn edit-btn"
                    title="Edit note"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#bd4343"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg>
                  </button>
                  <button
                    onClick={() => deleteNote(note._id)}
                    className="icon-btn delete-btn"
                    title="Delete note"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#313030"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
                  </button>
                </div>
              </div>
              <div className="note-content">
                <p>{note.content}</p>
              </div>
              <div className="note-footer">
                <div className="note-date">📅 {formatDate(note._id)}</div>
                <div className="note-id">#{note._id.slice(-6)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;