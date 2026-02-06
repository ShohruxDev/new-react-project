import { useQuery } from "@tanstack/react-query";
import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import API from "../../API/api";
const About = () => {
  if (!localStorage.getItem("accessToken")) {
    return <Navigate to="/login" replace />;
  }
  const navigate = useNavigate();
  const handlLogout = () => {
    localStorage.removeItem("accessToken");
    navigate("/login");
  };
  const {
    data: products,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['products'],
    queryFn: getData,
  });
  async function getData() {
   try {
    const res = await API.get('/products')
    return res.data.products
   } catch (error) {
    console.dir(error);
    return error
   }
  }
  if (isLoading) {
    return <h1>Loading...</h1>;
  }
  if (error) {
    return <h2>{error.message}</h2>;
  }
  return (
    <>
      <h1>Profile</h1>
    <div className="cards">
    {products.map((pr) => (
        <li className="li" key={pr.id}>
          <div className="tail"><img width={200} height={200} src={pr.images?.[0]} alt="" />
          <p>{pr.title}</p></div>
        </li>
      ))}
    </div>
    
      <button onClick={handlLogout} className="btn btn-more">
        Logout
      </button>
    </>
  );
};
export default About;
