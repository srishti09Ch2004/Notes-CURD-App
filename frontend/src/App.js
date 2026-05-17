// import { useEffect, useState } from "react";
// import axios from "axios";

// function App() {

//   const [notes, setNotes] = useState([]);
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");

//   const API = "http://localhost:5000/notes";

//   const fetchNotes = async () => {
//     const res = await axios.get(API);
//     setNotes(res.data);
//   };

//   useEffect(() => {
//     fetchNotes();
//   }, []);

//   const addNote = async () => {
//     await axios.post(API, { title, content });

//     setTitle("");
//     setContent("");

//     fetchNotes();
//   };

//   const deleteNote = async (id) => {
//     await axios.delete(`${API}/${id}`);
//     fetchNotes();
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Notes App</h1>

//       <input
//         placeholder="Title"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />

//       <br /><br />

//       <textarea
//         placeholder="Content"
//         value={content}
//         onChange={(e) => setContent(e.target.value)}
//       />

//       <br /><br />

//       <button onClick={addNote}>
//         Add Note
//       </button>

//       <hr />

//       {
//         notes.map((note) => (
//           <div key={note._id}>
//             <h3>{note.title}</h3>
//             <p>{note.content}</p>

//             <button onClick={() => deleteNote(note._id)}>
//               Delete
//             </button>

//             <hr />
//           </div>
//         ))
//       }

//     </div>
//   );
// }

// export default App;














// import { useEffect, useState } from "react";
// import axios from "axios";
// import "./App.css";

// function App() {
//   const [notes, setNotes] = useState([]);
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const API = "http://localhost:5000/notes";

//   const fetchNotes = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(API);
//       setNotes(res.data);
//       setError("");
//     } catch (err) {
//       setError("Failed to fetch notes");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchNotes();
//   }, []);

//   const addNote = async () => {
//     if (!title.trim() || !content.trim()) {
//       setError("Title and content are required!");
//       return;
//     }

//     try {
//       await axios.post(API, { title, content });
//       setTitle("");
//       setContent("");
//       setError("");
//       fetchNotes();
//     } catch (err) {
//       setError("Failed to add note");
//     }
//   };

//   const updateNote = async () => {
//     if (!title.trim() || !content.trim()) {
//       setError("Title and content are required!");
//       return;
//     }

//     try {
//       await axios.put(`${API}/${editingId}`, { title, content });
//       setTitle("");
//       setContent("");
//       setEditingId(null);
//       setError("");
//       fetchNotes();
//     } catch (err) {
//       setError("Failed to update note");
//     }
//   };

//   const deleteNote = async (id) => {
//     if (window.confirm("Are you sure you want to delete this note?")) {
//       try {
//         await axios.delete(`${API}/${id}`);
//         fetchNotes();
//       } catch (err) {
//         setError("Failed to delete note");
//       }
//     }
//   };

//   const startEditing = (note) => {
//     setEditingId(note._id);
//     setTitle(note.title);
//     setContent(note.content);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const cancelEditing = () => {
//     setEditingId(null);
//     setTitle("");
//     setContent("");
//     setError("");
//   };

//   return (
//     <div className="app-container">
//       <div className="header">
//         <h1>📝 Notes App</h1>
//         <p>Create, Read, Update, and Delete your notes</p>
//       </div>

//       {error && <div className="error-message">{error}</div>}

//       <div className="form-container">
//         <h2>{editingId ? "✏️ Edit Note" : "✨ Create New Note"}</h2>
        
//         <input
//           type="text"
//           placeholder="Note Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           className="title-input"
//         />

//         <textarea
//           placeholder="Write your note content here..."
//           value={content}
//           onChange={(e) => setContent(e.target.value)}
//           className="content-input"
//           rows="5"
//         />

//         <div className="button-group">
//           {editingId ? (
//             <>
//               <button onClick={updateNote} className="btn btn-update">
//                 Update Note
//               </button>
//               <button onClick={cancelEditing} className="btn btn-cancel">
//                 Cancel
//               </button>
//             </>
//           ) : (
//             <button onClick={addNote} className="btn btn-create">
//               Add Note
//             </button>
//           )}
//         </div>
//       </div>

//       <div className="notes-container">
//         <h2>Your Notes ({notes.length})</h2>
        
//         {loading && <div className="loading">Loading notes...</div>}

//         {!loading && notes.length === 0 && (
//           <div className="empty-state">
//             <p>No notes yet! Create your first note above ✨</p>
//           </div>
//         )}

//         <div className="notes-grid">
//           {notes.map((note) => (
//             <div key={note._id} className="note-card">
//               <div className="note-header">
//                 <h3>{note.title}</h3>
//                 <div className="note-actions">
//                   <button
//                     onClick={() => startEditing(note)}
//                     className="icon-btn edit-btn"
//                     title="Edit note"
//                   >
//                     ✏️
//                   </button>
//                   <button
//                     onClick={() => deleteNote(note._id)}
//                     className="icon-btn delete-btn"
//                     title="Delete note"
//                   >
//                     🗑️
//                   </button>
//                 </div>
//               </div>
//               <div className="note-content">
//                 <p>{note.content}</p>
//               </div>
//               <div className="note-footer">
//                 <small>ID: {note._id.slice(-6)}</small>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;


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

  const API = "http://localhost:5000/notes";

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
      setError("✨ Title and content are required!");
      return;
    }

    try {
      await axios.post(API, { title, content });
      setTitle("");
      setContent("");
      setSuccess("✅ Note created successfully!");
      setError("");
      fetchNotes();
    } catch (err) {
      setError("❌ Failed to add note");
    }
  };

  const updateNote = async () => {
    if (!title.trim() || !content.trim()) {
      setError("✨ Title and content are required!");
      return;
    }

    try {
      await axios.put(`${API}/${editingId}`, { title, content });
      setTitle("");
      setContent("");
      setEditingId(null);
      setSuccess("✏️ Note updated successfully!");
      setError("");
      fetchNotes();
    } catch (err) {
      setError("❌ Failed to update note");
    }
  };

  const deleteNote = async (id) => {
    if (window.confirm("🗑️ Are you sure you want to delete this note?")) {
      try {
        await axios.delete(`${API}/${id}`);
        setSuccess("🗑️ Note deleted successfully!");
        fetchNotes();
      } catch (err) {
        setError("❌ Failed to delete note");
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
        <h1>📝 Notes App</h1>
        <p>Create, Read, Update, and Delete your notes</p>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="form-container">
        <h2>
          {editingId ? "✏️ Edit Note" : "✨ Create New Note"}
        </h2>
        
        <input
          type="text"
          placeholder="📌 Enter note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="title-input"
        />

        <textarea
          placeholder="✍️ Write your amazing content here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="content-input"
          rows="5"
        />

        <div className="button-group">
          {editingId ? (
            <>
              <button onClick={updateNote} className="btn btn-update">
                ✏️ Update Note
              </button>
              <button onClick={cancelEditing} className="btn btn-cancel">
                ❌ Cancel
              </button>
            </>
          ) : (
            <button onClick={addNote} className="btn btn-create">
              ✨ Create Note
            </button>
          )}
        </div>
      </div>

      <div className="notes-container">
        <div className="notes-header">
          <h2>📚 Your Notes Collection</h2>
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
                    ✏️
                  </button>
                  <button
                    onClick={() => deleteNote(note._id)}
                    className="icon-btn delete-btn"
                    title="Delete note"
                  >
                    🗑️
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