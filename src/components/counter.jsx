import { useState, useEffect } from "react";
const Counter = () => {
  // useState()
  // const [getter,setter] = useState(initial_value)
  let [count, setCount] = useState(0);
  //   let count = 0;
  // event listener
  //* on increment
  const handleIncrement = () => {
    console.log("increment clicked");
    // count = count + 1;
    // setCount(count + 1); // 0 + 1 = 1
    // setCount(count + 1); // 0 + 1 = 1

    //* functional state update
    setCount((prev) => {
      return prev + 1;
    }); //
    // setCount((prev) => {
    //   return prev + 1;
    // });
  };
  //* on decrement
  const handleDecrement = () => {
    console.log("decrement clicked");
    // count = count - 1;
    setCount(count - 1);
  };

  //* on reset
  const handleReset = () => {
    console.log("reset clicked");
    // count = 0;
    setCount(0);
  };

  // useEffect(effect, dependencies)
  //! run after every render and re-render
  // useEffect(() => {
  //   console.log("effect: no dependencies array");
  // });

  //! run only once after the initial render
  // useEffect(() => {
  //   console.log("effect: empty dependencies array");
  // }, []);

  //! run when the specified dependencies change
  useEffect(() => {
    console.log("effect: dependencies array with count");

    //* cleanup function
    return () => {
      console.log("cleanup function: dependencies array with count");
    };
  }, [count]);

  console.log("counter re rendered");

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
};

export default Counter;
