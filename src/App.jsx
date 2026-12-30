// import React from "react";
import "./App.css";
import Counter from "./components/counter";
import LoginForm from "./components/login-form";
import RegisterForm from "./components/registerForm";
import ProductCard from "./components/productCard";
import UserCard from "./components/userCard";

function App() {
  // let x = 23;
  let product = {
    name: "Product 1",
    price: 1000,
    category: "cat 1",
  };
  return (
    <main>
      <h1>Hello world</h1>
      {/* <p>{x}</p>
      <p>{123 + 23}</p>
      <p>123 + 23</p> */}
      <hr />
      <br />
      <Counter />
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
      <ProductCard product={product} isFeatured />
      <ProductCard
        product={{ name: "product 2", price: 2000, category: "category 1" }}
      />
      {/* {UserCard()} */}
      <li>state</li>
    </main>
  );

  // return React.createElement(
  //   "main",
  //   null,
  //   React.createElement("h1", null, "Hello world"),
  // );
}

export default App;

//* jsx
//* component
//? function -> returns jsx
//? props : properties -> object
