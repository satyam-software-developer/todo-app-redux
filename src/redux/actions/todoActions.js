// // Action constants.

// export const ADD_TODO="ADD Todo";
// export const TOGGLE_TODO="Toggle Todo";

// // Action Creators
// export const addTodo = (text)=>({text, type:ADD_TODO});
// export const toggleTodo = (index)=>({index, type: TOGGLE_TODO});


// 🧩 Action Type Constants
// These constants define the different types of actions that can be dispatched to the Redux store.
// Using constants instead of hardcoding strings prevents typos and makes debugging easier.

export const ADD_TODO = "Add Todo"; // Action type for adding a new to-do item
export const TOGGLE_TODO = "Toggle Todo"; // Action type for toggling a to-do's completion status

// 🧠 Action Creator: addTodo
// This function creates and returns an action object to add a new to-do item.
// Parameters:
//   text → The text (description) of the to-do entered by the user.
// Returns:
//   An action object with 'type' and 'text' properties that Redux will send to the reducer.

export const addTodo = (text) => ({
  type: ADD_TODO, // Specifies that this action adds a new to-do
  text, // The content/text of the new to-do (payload)
});

// 🧠 Action Creator: toggleTodo
// This function creates and returns an action object to toggle (switch) a to-do's completion state.
// Parameters:
//   index → The position (index) of the to-do item in the list that needs to be toggled.
// Returns:
//   An action object with 'type' and 'index' properties that Redux will handle in the reducer.

export const toggleTodo = (index) => ({
  type: TOGGLE_TODO, // Specifies that this action toggles a to-do
  index, // The index of the to-do item to be toggled (payload)
});


