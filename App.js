import React from "react";
// import ReactDOM from "react-dom";
// latest version is below to import
import ReactDOM from "react-dom/client";
import "./index.css";

const heading = React.createElement(
  "h1",
  { id: "title", key: 1 },
  "Namaste JS"
);
const heading2 = React.createElement(
  "h2",
  { id: "title", key: 2 },
  "Namaste JS"
);

// this will give us a object so React.createElement is creating a object
console.log(heading);
// React.createElement => creates a object => and then React convert this in HTML and put it on DOM

// This is JSX expression which is converted to JS code by babel using React.createElement

// this is react Element
const heading3 = (
  <h3 className="name" key="h3">
    This is React element h3
  </h3>
);

// this is functional comp so capital H is used
const Heading4 = () => (
  <h4 className="name" key="h4">
    This is React element h4 as fuctioon comp
  </h4>
);

// this is functiona
const heading4New = () => (
  <h4 className="name" key="h4">
    This is React element h4 as function
  </h4>
);


// this is wrong because
// In JavaScript, when using an arrow function with curly braces {}, you need to explicitly use the return statement to return a value. Without return, the function doesn't return anything, leading to an error.

// Additionally, JSX fragments (<>...</>) cannot be used without returning them.
const heading5 = () => {
  <>
  <h4 className="name" key="h4">
    This is React element h5
  </h4>
  </>
};

// correct version of above
const heading55 = () => {
  return (
    <>
      <h4 className="name" key="h4">
        This is React element h5
      </h4>
    </>
  );
};

// Alternatively, you can use implicit returns by removing the curly braces {} and the return keyword:
const heading52 = () => (
  <>
    <h4 className="name" key="h4">
      This is React element h5
    </h4>
  </>
);



// this is function
const heading6 = () => {
  return (<h4 className="name" key="h4">
    This is React element h6
  </h4>)
};


const obj = {
  name: 'sachin',
  lname: 'shah'
}

for (key in obj ) {
  console.log('value of inside', obj[key])
}
// this is functional component, name start with upperCase

const HeaderComponent2 = () => {
  return (
    <div>
      {heading3}
      <Heading4 />
      <Heading4 ></Heading4 >
      <heading4New/>
      <heading4New></heading4New>
      {heading4New()}
      {heading5()}
      {heading6()}
      <h1>Header Tile</h1>
      <h2>Header Tile</h2>
    </div>
  );
};


const container = React.createElement(
  "div",
  { id: "container", label: "this-is-prop" },
  [heading, heading2]
);

const root = ReactDOM.createRoot(document.getElementById("root"));

// async defer
// root.render(container);
root.render(<HeaderComponent2/>);
