// import "./NoteList.css";
// import { useSelector, useDispatch } from "react-redux";
// import { deleteNote } from "../../redux/actions/noteActions";

// function NoteList() {
//     const notes=useSelector((state)=> state.noteReducer.notes);
//     const dispatch=useDispatch();

//   return (
//     <div className="container">
//     <ul>
//       {notes.map((note,index) => (
//         <li>
//             <p>{note.createdOn.toLocaleDateString()}</p>
//             <p className="note-content">{note.text}</p>
//             <button className="btn btn-danger"
//             onClick={()=> dispatch(deleteNote(index))}>Delete</button>
//             </li>
//       ))}
//     </ul>
//     </div>
//   );
// }

// export default NoteList;

// Importing the CSS file for styling this component
import "./NoteList.css";

// Importing hooks and utilities from react-redux
// - useSelector: used to access Redux store state
// - useDispatch: used to dispatch actions to Redux store
import { useSelector, useDispatch } from "react-redux";

// Importing the deleteNote action creator to remove a note from the Redux store
import { deleteNote } from "../../redux/actions/noteActions";

// Defining the functional component NoteList
function NoteList() {
  // Accessing notes array from the Redux store
  // useSelector allows us to read data from Redux state (specifically noteReducer.notes)
  const notes = useSelector((state) => state.noteReducer.notes);

  // useDispatch gives us the dispatch function to trigger actions (like deleting notes)
  const dispatch = useDispatch();

  // JSX returned by the component
  return (
    <div className="container">
      {/* Unordered list to display all notes */}
      <ul>
        {/* Looping over each note using map() to render dynamically */}
        {notes.map((note, index) => (
          // Each list item represents a single note
          // Adding a key for unique identification is recommended in React lists
          <li key={index}>
            {/* Displaying the note creation date */}
            {/* note.createdOn is assumed to be a Date object */}
            <p className="note-date">{note.createdOn.toLocaleDateString()}</p>

            {/* Displaying the text/content of the note */}
            <p className="note-content">{note.text}</p>

            {/* Delete button to remove the note */}
            {/* When clicked, it dispatches deleteNote action with the note index */}
            <button
              className="btn btn-danger"
              onClick={() => dispatch(deleteNote(index))}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Exporting the NoteList component as default
// This makes it available for use in other parts of the app
export default NoteList;
