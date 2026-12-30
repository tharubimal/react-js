import { useState } from "react";
import Input from "./input";

const RegisterForm = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  console.log(data);

  // Handle input changes
  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setData({
      ...data,
      [name]: value,
    });
  };

  // Form submit
  const onSubmit = async (e) => {
    e.preventDefault();

    console.log("Registration submitted", data);

    if (data.password !== data.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Registration successful!");
  };

  return (
    <div>
      <h1>Register Form</h1>

      <form onSubmit={onSubmit}>
        <Input
          label={"Name"}
          name={"name"}
          id={"name"}
          type="text"
          placeholder={"Enter your name"}
          handleChange={handleChange}
        />

        <Input
          label={"Email"}
          name={"email"}
          id={"email"}
          type="email"
          placeholder={"johndoe@gmail.com"}
          handleChange={handleChange}
        />

        <Input
          label={"Password"}
          name={"password"}
          id={"password"}
          type="password"
          placeholder={"Enter your password"}
          handleChange={handleChange}
        />

        <Input
          label={"Confirm Password"}
          name={"confirmPassword"}
          id={"confirmPassword"}
          type="password"
          placeholder={"Confirm your password"}
          handleChange={handleChange}
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default RegisterForm;
