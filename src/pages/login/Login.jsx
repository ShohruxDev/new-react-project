import React, { useState } from "react";
import "./Login.css";
import API from "../../API/api";
import { Navigate, useNavigate } from "react-router-dom";
const Login = () => {
  const [userName, setuserName] = useState("");
  const [pass, setpass] = useState("");
  const navigate = useNavigate();
  if (localStorage.getItem("accessToken")) {
    return <Navigate to="/about" replace />;
  }
  const handlsumbit = async (e) => {
    e.preventDefault();
    console.log(e.target[0].value), console.log(e.target[1].value);
    try {
      const res = await API.post("/auth/login", {
        username: userName,
        password: pass,
      });
      localStorage.setItem("accessToken", res.data.accessToken);
      if (res.status === 200) {
        navigate("/about");
      }
      console.log(res);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <form onSubmit={handlsumbit}>
        <input
          value={userName}
          onChange={(e) => setuserName(e.target.value)}
          className="inputt"
          type="Username"
          placeholder="Username: emilys"
        />
        <input
          value={pass}
          onChange={(e) => setpass(e.target.value)}
          className="inputt"
          type="text"
          placeholder="Password: emilyspass"
        />
        <button className="btn">Submit</button>
      </form>
    </>
  );
};

export default Login;
