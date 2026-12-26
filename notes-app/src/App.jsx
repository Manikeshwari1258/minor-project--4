
import { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import "./App.css";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("myNotes");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");

  // Save notes automatically
  useEffect(() => {
    localStorage.setItem("myNotes", JSON.stringify(notes));
  }, [notes]);

  // Create new note
  const addNote = (title, content, category) => {
    const newNote = {
      id: Date.now(),
      title,
      content,
      category,
      createdAt: new Date().toISOString()
    };

    setNotes((previous) => [newNote, ...previous]);
  };

  // Delete note
  const deleteNote = (id) => {
    setNotes((previous) =>
      previous.filter((note) => note.id !== id)
    );
  };

  // Edit note
  const editNote = (id) => {
    const selectedNote = notes.find((note) => note.id === id);

    const newTitle = prompt("Edit note title:", selectedNote.title);

    if (newTitle === null || newTitle.trim() === "") return;

    const newContent = prompt(
      "Edit note content:",
      selectedNote.content
    );

    if (newContent === null || newContent.trim() === "") return;

    setNotes((previous) =>
      previous.map((note) =>
        note.id === id
          ? {
              ...note,
              title: newTitle.trim(),
              content: newContent.trim()
            }
          : note
      )
    );
  };

  // Search notes by title, content or category
  const filteredNotes = notes.filter((note) =>
    `${note.title} ${note.content} ${note.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="notes-container">
      <header className="notes-header">
        <h1>My Notes</h1>
        <p>Save your thoughts, ideas and important information.</p>
      </header>

      <div className="notes-count">
        <h2>{notes.length}</h2>
        <p>Total Notes</p>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search your notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <NoteForm addNote={addNote} />

      <h2 className="all-notes-title">All Notes</h2>

      <div className="notes-grid">
        {filteredNotes.length === 0 ? (
          <p className="empty-message">
            {notes.length === 0
              ? "No notes yet. Create your first note!"
              : "No matching notes found."}
          </p>
        ) : (
          filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              editNote={editNote}
              deleteNote={deleteNote}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;

