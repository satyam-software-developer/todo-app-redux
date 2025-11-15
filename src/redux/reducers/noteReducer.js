
// import {ADD_NOTE, DELETE_NOTE} from "../actions/noteActions";

// const initialState={
//     notes:[{text:'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam'
//     , createdOn: new Date()},
//     {text:'Aliquam erat volutpat. Ut tincidunt, velit vel aliquam commodo, tellus urna auctor tortor, non ultrices libero ante sed magna.'
//     , createdOn: new Date()}]
// };


// export function noteReducer(state=initialState, action){
//     switch(action.type){
//         case ADD_NOTE:
//             return {
//                 ...state,
//                 notes:[
//                     ...state.notes,
//                     {
//                         text:action.text,
//                         createdOn: new Date()
//                     }
//                 ]
//             }
//         case DELETE_NOTE:
//             state.notes.splice(action.index,1);
//             console.log(state.notes);
//             return{
//                 ...state,
//                 notes: [...state.notes]
//             }
//         default:
//             return state;
//     }
// }



// 🧩 Importing action type constants from noteActions.js
// These constants represent the types of actions that this reducer will handle.
import { ADD_NOTE, DELETE_NOTE } from "../actions/noteActions";


// 🧠 Initial State
// This is the default state of the note feature before any actions are dispatched.
// It contains a 'notes' array with two sample notes, each having 'text' and 'createdOn' properties.
const initialState = {
  notes: [
    {
      text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam',
      createdOn: new Date() // Stores the date and time when the note was created
    },
    {
      text: 'Aliquam erat volutpat. Ut tincidunt, velit vel aliquam commodo, tellus urna auctor tortor, non ultrices libero ante sed magna.',
      createdOn: new Date() // Another example note
    }
  ]
};


// 🧩 Reducer Function: noteReducer
// Reducers are pure functions that take the current state and an action as inputs
// and return a new updated state depending on the action type.
export function noteReducer(state = initialState, action) {
  switch (action.type) {

    // ✏️ CASE 1: ADD_NOTE
    // Triggered when the user creates a new note.
    // A new note object (with 'text' and 'createdOn') is added to the existing 'notes' array.
    case ADD_NOTE:
      return {
        ...state, // Spread the existing state to avoid overwriting other properties
        notes: [
          ...state.notes, // Keep all existing notes
          {
            text: action.text, // Add the new note text from the dispatched action
            createdOn: new Date() // Record the current timestamp
          }
        ]
      };

    // 🗑️ CASE 2: DELETE_NOTE
    // Triggered when the user clicks the "Delete" button on a note.
    // The note at the given index is removed from the 'notes' array.
    case DELETE_NOTE:
      // ⚠️ 'splice' modifies the original array (not ideal in Redux), 
      // but we create a new array afterward to maintain immutability.
      state.notes.splice(action.index, 1);
      console.log(state.notes); // Debugging: shows remaining notes after deletion

      return {
        ...state,            // Keep the rest of the state intact
        notes: [...state.notes] // Spread to create a new array reference for Redux to detect the change
      };

    // 🧍‍♂️ DEFAULT CASE
    // If the reducer receives an unknown action type,
    // it simply returns the current state without modification.
    default:
      return state;
  }
}

