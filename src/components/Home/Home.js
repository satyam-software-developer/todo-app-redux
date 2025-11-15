
// import "./Home.css";

// function Home(){

//     return(
//         <div className="home-container">
//             <a href="todo" className="btn btn-warning link">
//                 To Do App
//             </a>
//             <a href="notes" className="btn btn-warning link">
//                 Note Keeper
//             </a>
//         </div>
//     )
// }

// export default Home;



// Importing the CSS file to apply styles specific to this component
import "./Home.css";

// Defining a functional React component named 'Home'
function Home() {

    // The component returns JSX (HTML-like syntax)
    return (
        // Main container div for the home page content
        <div className="home-container">
            
            {/* 
              Anchor tag (link) that redirects to the To-Do App page.
              Using Bootstrap's 'btn' and 'btn-warning' classes for button styling.
              'link' is a custom class defined in Home.css for additional styles.
            */}
            <a href="todo" className="btn btn-warning link">
                To Do App
            </a>

            {/* 
              Another anchor tag that redirects to the Note Keeper page.
              Same button styling for consistency.
            */}
            <a href="notes" className="btn btn-warning link">
                Note Keeper
            </a>
        </div>
    );
}

// Exporting the Home component as the default export
// This allows it to be imported and used in other files (like App.js)
export default Home;
