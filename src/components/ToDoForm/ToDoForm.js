// import { useState } from "react";
// import { useDispatch } from "react-redux";
// import {addTodo} from "../../redux/actions/todoActions";

// import "./ToDoForm.css";

// function ToDoForm() {
//   const [todoText, setTodoText] = useState("");
//   const disptach = useDispatch();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setTodoText("");
//     disptach(addTodo(todoText));
//   };

//   return (
//     <div className="container">

//     <form onSubmit={handleSubmit}>
//       <input
//         type="text"
//         className="form-control mb-3"
//         value={todoText}
//         onChange={(e) => setTodoText(e.target.value)}
//       />
//       <button className="btn btn-success float-end" type="submit">Create Todo</button>
//     </form>
//     </div>
//   );
// }

// export default ToDoForm;

// Importing React hook useState for managing local state
import { useState } from "react";

// Importing useDispatch from react-redux to send actions to the Redux store
import { useDispatch } from "react-redux";

// Importing the action creator addTodo which adds a new todo item to the Redux store
import { addTodo } from "../../redux/actions/todoActions";

// Importing the CSS file for styling this component
import "./ToDoForm.css";

// Defining the functional component ToDoForm
function ToDoForm() {
  // Declaring local state variable 'todoText' to store user input
  // 'setTodoText' is the function to update that state
  const [todoText, setTodoText] = useState("");

  // Initializing the Redux dispatch function
  const dispatch = useDispatch();

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page reload on form submission

    // Dispatches the addTodo action with the current todo text as payload
    dispatch(addTodo(todoText));

    // Clears the input field after adding the todo
    setTodoText("");
  };

  // Returning JSX to render the form UI
  return (
    <div className="container">
      {/* Form to take todo input from the user */}
      <form onSubmit={handleSubmit}>
        {/* Input field for entering todo text */}
        {/* Controlled input: value is bound to todoText and updates on change */}
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Enter your todo..."
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
        />

        {/* Submit button that triggers form submission */}
        <button className="btn btn-success float-end" type="submit">
          Create Todo
        </button>
      </form>
    </div>
  );
}

// Exporting the ToDoForm component as default
// This allows it to be imported and used in other components
export default ToDoForm;
