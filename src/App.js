// import { Fragment } from "react";
// import { Provider } from "react-redux";
// import TodoForm from "./components/ToDoForm/ToDoForm";
// import TodoList from "./components/ToDoList/ToDoList";
// import {store} from "./redux/store";
// import {BrowserRouter, Routes, Route} from "react-router-dom";

// import './App.css';
// import NoteForm from "./components/NoteForm/NoteForm";
// import NoteList from "./components/NoteList/NoteList";
// import Home from "./components/Home/Home";
// import NavBar from "./components/NavBar/NavBar";

// function App() {
//   return (
//     <div>
//       <Provider store={store}>
//         <BrowserRouter>
//         <Routes>
//           <Route path="" element={<Home />}>

//           </Route>
//           <Route path="todo"
//           element={
//             <Fragment>
//               <NavBar />
//              <h1>To Dos</h1>
//               <TodoForm  />
//               <TodoList />
//             </Fragment>
//           }>

//           </Route>
//           <Route path="notes"
//           element={
//             <Fragment>
//                <NavBar />
//                <h1>Notes</h1>
//               <NoteForm  />
//               <NoteList />
//             </Fragment>
//           }>

//             </Route>
//         </Routes>

//         </BrowserRouter>
//       </Provider>
//     </div>
//   );
// }

// export default App;


// Import necessary React components and libraries
import { Fragment } from "react"; // Allows grouping elements without adding extra DOM nodes
import { Provider } from "react-redux"; // Makes Redux store available to all components
import { BrowserRouter, Routes, Route } from "react-router-dom"; // Enables routing between pages

// Import Redux store
import { store } from "./redux/store";

// Import components for ToDo feature
import TodoForm from "./components/ToDoForm/ToDoForm";
import TodoList from "./components/ToDoList/ToDoList";

// Import components for Notes feature
import NoteForm from "./components/NoteForm/NoteForm";
import NoteList from "./components/NoteList/NoteList";

// Import Home and NavBar components
import Home from "./components/Home/Home";
import NavBar from "./components/NavBar/NavBar";

// Import CSS file for styling
import "./App.css";

// Main App component
function App() {
  return (
    <div>
      {/* 
        The <Provider> component wraps the entire app
        so that all child components can access the Redux store.
      */}
      <Provider store={store}>
        {/* 
          The BrowserRouter component enables routing in the app.
          It listens to URL changes and displays the appropriate component.
        */}
        <BrowserRouter>
          {/* 
            Routes component defines all available routes in the app.
          */}
          <Routes>
            {/* 
              Default or root route — displays the Home component.
              This will render when the path is just "/".
            */}
            <Route path="" element={<Home />} />

            {/* 
              Route for the To-Do page.
              Displays a navigation bar, a title, the To-Do form, and the To-Do list.
            */}
            <Route
              path="todo"
              element={
                <Fragment>
                  <NavBar /> {/* Top navigation bar */}
                  <h1>To Dos</h1> {/* Page title */}
                  <TodoForm /> {/* Component to add a new To-Do */}
                  <TodoList /> {/* Component to display list of To-Dos */}
                </Fragment>
              }
            />

            {/* 
              Route for the Notes page.
              Displays a navigation bar, a title, the Note form, and the Note list.
            */}
            <Route
              path="notes"
              element={
                <Fragment>
                  <NavBar /> {/* Top navigation bar */}
                  <h1>Notes</h1> {/* Page title */}
                  <NoteForm /> {/* Component to add a new Note */}
                  <NoteList /> {/* Component to display list of Notes */}
                </Fragment>
              }
            />
          </Routes>
        </BrowserRouter>
      </Provider>
    </div>
  );
}

// Export the App component as default
export default App;
