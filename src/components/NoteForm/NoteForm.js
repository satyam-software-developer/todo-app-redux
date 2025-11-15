// import { useState } from "react";
// import "./NoteForm.css";
// import { useDispatch } from "react-redux";
// import { addNote } from "../../redux/actions/noteActions";

// function NoteForm() {
//   const [noteText, setNoteText] = useState("");
//   const dispatch = useDispatch();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     dispatch(addNote(noteText))
//     setNoteText("");
//   };

//   return (
//     <div className="container">
      
//     <form onSubmit={handleSubmit}>
//       <textarea
//         type="text"
//         className="form-control mb-3"
//         value={noteText}
//         onChange={(e) => setNoteText(e.target.value)}
//       />
//       <button className="btn btn-success float-end" type="submit">Create Note</button>
//     </form>
//     </div>
//   );
// }

// export default NoteForm;


// Importing useState hook from React to manage local component state
import { useState } from "react";

// Importing CSS file for styling this component
import "./NoteForm.css";

// Importing useDispatch hook from react-redux to dispatch actions to the Redux store
import { useDispatch } from "react-redux";

// Importing the addNote action creator to add a new note to the store
import { addNote } from "../../redux/actions/noteActions";

// Defining the NoteForm functional component
function NoteForm() {

  // Local state to store the current text input for the note
  const [noteText, setNoteText] = useState("");

  // useDispatch hook gives access to the dispatch function for triggering Redux actions
  const dispatch = useDispatch();

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the page from refreshing on form submission

    // Dispatching the addNote action with the current note text as payload
    dispatch(addNote(noteText));

    // Resetting the input field after submitting the note
    setNoteText("");
  };

  // JSX returned by this component
  return (
    <div className="container">
      {/* Form for creating a new note */}
      <form onSubmit={handleSubmit}>

        {/* 
          Textarea input field for entering the note
          - value: controlled by noteText state
          - onChange: updates state as user types
        */}
        <textarea
          type="text"
          className="form-control mb-3"
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          placeholder="Write your note here..." // optional placeholder for better UX
          rows="4"
        />

        {/* 
          Submit button to create a new note
          - 'btn-success' gives it a green color (Bootstrap)
          - 'float-end' aligns it to the right
        */}
        <button className="btn btn-success float-end" type="submit">
          Create Note
        </button>
      </form>
    </div>
  );
}

// Exporting the NoteForm component as default
// This allows it to be imported and used in other parts of the app
export default NoteForm;

