// // const redux = require("redux");

// import * as redux from "redux";
// import { combineReducers } from "redux";
// import { noteReducer } from "./reducers/noteReducer";
// import {todoReducer} from "./reducers/todoReducer";

// const result = combineReducers({
//     todoReducer,
//     noteReducer
// })

// export const store = redux.createStore(result);

// Import all functions from the Redux library
import * as redux from "redux";

// Import the combineReducers helper function from Redux
// This function allows us to merge multiple reducers into a single root reducer.
import { combineReducers } from "redux";

// Import the individual reducers for notes and todos
import { noteReducer } from "./reducers/noteReducer";
import { todoReducer } from "./reducers/todoReducer";

// Combine both reducers (todoReducer and noteReducer) into a single root reducer
// The resulting state structure will look like:
// {
//    todoReducer: { ...todoState },
//    noteReducer: { ...noteState }
// }
const result = combineReducers({
  todoReducer,
  noteReducer,
});

// Create a Redux store using the combined reducer
// The store holds the complete state tree of the app
// and allows dispatching actions to update state.
export const store = redux.createStore(result);

// ✅ Explanation:
// - The store acts as the central data source for the entire app.
// - combineReducers merges multiple reducers managing different parts of state.
// - createStore initializes the Redux store with this combined reducer.
