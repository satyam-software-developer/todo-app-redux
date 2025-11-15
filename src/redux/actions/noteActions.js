
// export const ADD_NOTE="Add Note";
// export const DELETE_NOTE="Delete Note";

// // Action Creators
// export const addNote = (text)=>({text, type:ADD_NOTE});
// export const deleteNote = (index)=>({index, type: DELETE_NOTE});



// Defining constant action types for better code readability and to avoid typos
// These constants represent the types of actions that can be performed on notes
export const ADD_NOTE = "Add Note";
export const DELETE_NOTE = "Delete Note";


// 🧩 Action Creator for adding a new note
// This function creates an action object that tells the reducer to add a new note
// Parameters:
//   text → the text/content of the note entered by the user
// Returns:
//   An action object containing the type (ADD_NOTE) and payload (note text)
export const addNote = (text) => ({
    type: ADD_NOTE,  // Action type for adding a note
    text             // Payload (note text)
});


// 🧩 Action Creator for deleting a note
// This function creates an action object that tells the reducer to delete a specific note
// Parameters:
//   index → the position of the note to be deleted in the notes array
// Returns:
//   An action object containing the type (DELETE_NOTE) and payload (note index)
export const deleteNote = (index) => ({
    type: DELETE_NOTE, // Action type for deleting a note
    index              // Payload (note index)
});
