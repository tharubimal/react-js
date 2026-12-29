import { useState } from "react";
import Input from "./input";

const LoginForm = () => {
  // button , form , input , label
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  console.log(data);
  // input -> change event -> onChange
  // const handleEmailChange = (e) => {
  //   const email = e.target.value;
  //   // setEmail(email);
  //   // {email:'12',password:'asdf'}
  //   //
  //   setData({
  //     ...data,
  //     email: email,
  //   });
  // };
  // const handlePasswordChange = (e) => {
  //   const password = e.target.value;
  //   // setPassword(password);
  //   // {email:'',password:''}
  //   //
  //   setData({
  //     ...data,
  //     password: password,
  //   });
  // };

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData({
      ...data,
      [name]: value,
    });
  };

  // form -> submit event -> onSubmit
  //* submit event
  const onSubmit = async (e) => {
    try {
    e.preventDefault();
    console.log("form submitted", data);

      //* send http post request -> api/v1/auth/login -> body
      const res = await fetch("http://localhost:5000/api/v1/auth/login", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Login Form</h1>
      <form onSubmit={onSubmit}>
        {/* email input  */}
        <Input 
        label={"Email"}
        name={"email"}
        id={"email"}
        type="email"
        placeholder={"johndoe@gmail.com"}
        handleChange={handleChange}
        />
        {/* password input */}
        <Input 
        label={"Password"}
        name={"password"}
        id={"password"}
        type="password"
        placeholder="Enter your password"
        handleChange={handleChange}
        />

        {/* submit button */}
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginForm;
