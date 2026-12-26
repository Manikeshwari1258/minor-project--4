
function NoteCard({ note, editNote, deleteNote }) {
  return (
    <div className="note-card">
      <div className="note-heading">
        <h3>{note.title}</h3>
        <span>{note.category}</span>
      </div>

      <p className="note-content">{note.content}</p>

      <small>
        Created: {new Date(note.createdAt).toLocaleString()}
      </small>

      <div className="note-actions">
        <button onClick={() => editNote(note.id)}>
          Edit
        </button>

        <button onClick={() => deleteNote(note.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default NoteCard;
