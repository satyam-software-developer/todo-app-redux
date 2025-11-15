
// import "./NavBar.css";

// function NavBar(){
//     return(
//         <nav class="navbar navbar-expand-lg bg-body-tertiary">
//   <div class="container-fluid">
//     <a class="navbar-brand" href="/">Utility Apps</a>
//     <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
//       <span class="navbar-toggler-icon"></span>
//     </button>
//     <div class="collapse navbar-collapse" id="navbarSupportedContent">
//       <ul class="navbar-nav me-auto mb-2 mb-lg-0">
//         <li class="nav-item">
//           <a class="nav-link active" aria-current="page" href="todo">To Do</a>
//         </li>
//         <li class="nav-item">
//           <a class="nav-link active" aria-current="page" href="notes">Note</a>
//         </li> 
//       </ul>
//     </div>
//   </div>
// </nav>
//     );
// }

// export default NavBar;



// Importing the CSS file for styling the navigation bar
import "./NavBar.css";

// Defining the NavBar functional component
function NavBar() {
  return (
    // Bootstrap navbar component structure
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      {/* The 'container-fluid' class ensures the navbar spans the full width */}
      <div className="container-fluid">

        {/* 
          Navbar Brand (title or logo)
          Clicking this link takes the user to the home page ('/')
        */}
        <a className="navbar-brand" href="/">
          Utility Apps
        </a>

        {/* 
          Button for toggling the navbar on smaller screens (mobile view)
          This appears as a hamburger menu (three lines icon)
        */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* 
          Collapsible section of the navbar
          Contains navigation links that can expand or collapse
        */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">

          {/* Unordered list for navigation links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            {/* 
              List item for the To-Do app link
              'nav-link active' gives it Bootstrap’s link styling
            */}
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="todo">
                To Do
              </a>
            </li>

            {/* 
              List item for the Note Keeper app link
              Same Bootstrap classes for consistent styling
            */}
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="notes">
                Note
              </a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

// Exporting the NavBar component as the default export
// This makes it available for import in other files (like App.js)
export default NavBar;
