// import { useSelector, useDispatch } from "react-redux";
// import { toggleTodo } from "../../redux/actions/todoActions";

// import "./ToDoList.css";

// function ToDoList() {

//   const todos=useSelector((state)=> state.todoReducer.todos);
//   console.log(todos);
//   const disptach = useDispatch();
//   // const todos= store.getState().todos;

//   return (
//     <div className="container">
//     <ul>
//       {todos.map((todo,index) => (
//         <li key={todo.id}>
//           <span className="content">{todo.text}</span>
//           <span className={todo.completed ? 'completed':'pending'}>{todo.completed ? 'Completed': 'Pending'}</span>
//           <button className="btn btn-warning"
//           onClick={()=>{disptach(toggleTodo(index))}}
//           >Toggle</button>
//           </li>
//       ))}
//     </ul>
//     </div>
//   );
// }

// export default ToDoList;

// Importing useSelector and useDispatch hooks from react-redux
// useSelector is used to access the Redux store state
// useDispatch is used to send actions to the Redux store
import { useSelector, useDispatch } from "react-redux";

// Importing the toggleTodo action creator to toggle a todo item’s completion status
import { toggleTodo } from "../../redux/actions/todoActions";

// Importing CSS file for styling the todo list
import "./ToDoList.css";

// Defining the ToDoList functional component
function ToDoList() {
  // Using useSelector to get the todos array from Redux store
  // Accessing it from the todoReducer slice of the state
  const todos = useSelector((state) => state.todoReducer.todos);

  // Creating a dispatch function to send actions to Redux
  const dispatch = useDispatch();

  // Rendering the UI
  return (
    <div className="container">
      {/* Unordered list to display all todos */}
      <ul>
        {todos.map((todo, index) => (
          // Each todo is displayed as a list item
          // The "key" prop ensures React can efficiently manage re-renders
          <li key={todo.id}>
            {/* Display the todo text */}
            <span className="content">{todo.text}</span>

            {/* Display status: either 'Completed' or 'Pending' */}
            {/* Class name changes dynamically for conditional styling */}
            <span className={todo.completed ? "completed" : "pending"}>
              {todo.completed ? "Completed" : "Pending"}
            </span>

            {/* Button to toggle completion status of the todo */}
            <button
              className="btn btn-warning"
              onClick={() => {
                // Dispatch the toggleTodo action with the index of the todo
                dispatch(toggleTodo(index));
              }}
            >
              Toggle
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Exporting the component so it can be used elsewhere in the app
export default ToDoList;
