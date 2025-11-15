// import { ADD_TODO, TOGGLE_TODO } from "../actions/todoActions";

// const initialState = {
//   todos: [
//     { text: "Go to Gym at 6", completed: false },
//     { text: "Study at 8", completed: true },
//   ],
// };

// export function todoReducer(state = initialState, action) {
//   switch (action.type) {
//     case ADD_TODO:
//       return {
//         ...state,
//         todos: [
//           ...state.todos,
//           {
//             text: action.text,
//             completed: false,
//           },
//         ],
//       };
//     case TOGGLE_TODO:
//       return {
//         ...state,
//         todos: state.todos.map((todo, i) => {
//           if (i === action.index) {
//             todo.completed = !todo.completed;
//           }
//           return todo;
//         }),
//       };
//     default:
//       return state;
//   }
// }

// 🧩 Importing Action Type Constants
// These constants represent the action types that this reducer can respond to.
import { ADD_TODO, TOGGLE_TODO } from "../actions/todoActions";

// 🧠 Initial State
// The initial state of our Todo feature before any actions occur.
// It contains a 'todos' array with sample tasks.
const initialState = {
  todos: [
    { text: "Go to Gym at 6", completed: false }, // Task 1: Not completed
    { text: "Study at 8", completed: true }, // Task 2: Already completed
  ],
};

// 🧩 Reducer Function: todoReducer
// Reducers are pure functions that take the current state and an action,
// then return a new updated state based on the type of action.
export function todoReducer(state = initialState, action) {
  switch (action.type) {
    // ✏️ CASE 1: ADD_TODO
    // Triggered when a new todo is added.
    // We create a new todo object and append it to the existing todos list.
    case ADD_TODO:
      return {
        ...state, // Spread the existing state to avoid overwriting other properties
        todos: [
          ...state.todos, // Keep existing todos
          {
            text: action.text, // Text of the new todo (from the dispatched action)
            completed: false, // New todos are incomplete by default
          },
        ],
      };

    // 🔁 CASE 2: TOGGLE_TODO
    // Triggered when the user toggles a todo’s status between completed and pending.
    // We use 'map' to return a new array, updating only the matching todo item.
    case TOGGLE_TODO:
      return {
        ...state, // Keep other state properties intact
        todos: state.todos.map((todo, i) => {
          // When the index matches the one passed in the action
          if (i === action.index) {
            // Flip the 'completed' boolean value (true → false or false → true)
            todo.completed = !todo.completed;
          }
          // Return the updated or unchanged todo
          return todo;
        }),
      };

    // 🧍‍♂️ DEFAULT CASE
    // If the reducer receives an unknown action type,
    // return the current state unchanged.
    default:
      return state;
  }
}
