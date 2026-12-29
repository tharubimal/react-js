import { useState } from "react";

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
  const onSubmit = (e) => {
    e.preventDefault();
    console.log("form submitted", data);

    //* send http post request -> api/v1/auth/login -> body
  };

  return (
    <div>
      <h1>Login Form</h1>
      <form onSubmit={onSubmit}>
        {/* email input  */}
        <div>
          <label>Email</label>
          <input
            name="email"
            id="email"
            type="email"
            placeholder="johndoe@gmail.com"
            // onChange={handleEmailChange}
            onChange={handleChange}
          />
        </div>
        {/* password input */}
        <div>
          <label>Password</label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="enter your password"
            // onChange={handlePasswordChange}
            onChange={handleChange}
          />
        </div>

        {/* submit button */}
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginForm;
