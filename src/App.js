import React, { useState, useEffect } from "react";
import { useFormik } from "formik";
import axios from "axios";
import style from "./style.css";
import {ToastContainer, toast} from 'react-toastify';

export default function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("https://dummyjson.com/users")
      .then((response) => {
        setUsers(response.data.users);
      })
      .catch((ex) => {
        console.log("Error:", ex);
      });
  }, []);

  const formik = useFormik({
    initialValues: {
      name: '',
      password: ''
    },
    onSubmit: (values) => {
      const userFound = users.find(
        (user) =>
          user.username === values.name &&
          user.password === values.password
      );

      if (userFound) {
        toast.success(" User Login Successfully!", {
          position: "top-center",
          autoClose: 2000
        });
      } else {
        toast.error(" Invalid username or password", {
          position: "top-center",
          autoClose: 2000
        });
      }
    }
  });

  return (
    <div className="full">
      <form onSubmit={formik.handleSubmit}>
        <h2 className="pb-3">Login Details</h2>
        
        <div className="mb-3">
          <label htmlFor="name" className="block font-semibold">Enter Your Name</label>
          <input
            name="name"
            onChange={formik.handleChange}
            value={formik.values.name}
            type="text"
            placeholder="Enter your name"
            required
          />
          &nbsp;
          <span>*</span>
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="block font-semibold">Enter Your Password</label>
          <input
            name="password"
            onChange={formik.handleChange}
            value={formik.values.password}
            type="password"
            placeholder="Enter your password"
            required />
          &nbsp;<span>*</span>
        </div>

        <button type="submit" className="btn btn-primary">
          Login
        </button>
        <ToastContainer />
      </form>
    </div>
  );
}
