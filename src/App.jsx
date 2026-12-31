// import React from "react";
import "./App.css";
import Counter from "./components/counter";
import LoginForm from "./components/login-form";
import RegisterForm from "./components/registerForm";
import ProductCard from "./components/productCard";
import UserCard from "./components/userCard";
import { useState } from "react";
import UserList from "./components/userList";

function App() {

  const [show, setShow] = useState(true);
  // let x = 23;
  // let product = {
  //   name: "Product 1",
  //   price: 1000,
  //   category: "cat 1",
  // };

  const products =[
    {
      id: 1,
      name: "Product 1",
      price: 1000,
      category: "cat 1",
    },
    {
      id: 2,
      name: "Product 2",
      price: 2000,
      category: "cat 2",
    },
    {
      id: 3,
      name: "Product 3",
      price: 3000,
      category: "cat 3",
    },
  ];

  let fruits = ["apple", "banana", "orange", "grapes"];

  return (
    <main>
      <h1>Hello world</h1>

      <hr />
      <UserList />
      {/* <p>{x}</p>
      <p>{123 + 23}</p>
      <p>123 + 23</p> */}
      <hr />
      <br />
      <button onClick={() => {setShow((prev) => !prev)}}>Toggle Counter</button>
      {show && <Counter />}
      <br />
      <hr />
      <br />
      <LoginForm />
      <br />
      <hr />
      <RegisterForm />

      <hr />
      {/* props:{} => {name:"John Doe" , email:'john@gmail.com'} */}
      {/* user card */}
      <UserCard
        name={"John Doe"}
        email={"john@gmail.com"}
        phone={"+977-9876543456"}
        role={"Admin"}
      />
      <br />
      <UserCard
        name={"Alice Doe"}
        email={"alice@gmail.com"}
        phone={"+977-9876543456"}
        role={"User"}
      />
      <UserCard
        name={"Alice Doe"}
        email={"alice@gmail.com"}
        phone={"+977-9876543456"}
        // role={"User"}
      />
      <br />
      {/* <ProductCard product={product} isFeatured />
      <ProductCard
        product={{ name: "product 2", price: 2000, category: "category 1" }}
      /> */}
      {/* {UserCard()} */}

      <ol>
        {fruits.map((fruit) => {
        return <li key={fruit} >{fruit}</li>
       })}
      </ol>
      <li>state</li>

      <div>
        <h1 style={{ color: "blue", fontSize: "50px" }}>Products List</h1>
      {products.map((product) => {
        return (
          <ProductCard
            key={product.id}
            product={product}
            isFeatured
          />
        );
      })}
      </div>
    </main>
  );
};

  // return React.createElement(
  //   "main",
  //   null,
  //   React.createElement("h1", null, "Hello world"),
  // );


export default App;

//* jsx
//* component
//? function -> returns jsx
//? props : properties -> object

//* hooks - hooks are functions that let you "hook into" React state and lifecycle features from function components
//? useState() -> manage component local state
//? useEffect() -> manage side effects: api calls, subscriptions, timers, dom event listeners, socket connections, storage, etc
//? useRef() -> manage references to dom elements or component instances, state
//? useContext() -> Access shared context data
//! performance optimization: avoid unnecessary re-renders, memoization, caching, etc
//? useMemo() -> memoize expensive calculations or derived state
//? useCallback() -> memorize functions to avoid re-creation on every render

//* html tags -> jsx tags
//todo: semantic & non-semantic tags
//todo: inline, block, inline-block elements

//* heading tags -> h1, h2, h3, h4, h5, h6
//* text formating -> span, i, em, b, strong, bold, code, mark
//* layout tags -> div, section, article, aside, main, header, footer, nav
//* paragraph ->  p
//* list tags -> ul, ol, li
//* hyperlink -> a
//* multimedia -> img, video, audio
//* table -> table, tr, td, thead, tbody, tfoot


//todo: CSR & SSR
//todo: SPA & MPA
//todo: DOM