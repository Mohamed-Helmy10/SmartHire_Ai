import React from "react";
import Input from "../sign-up/Input";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";



 function FormCard({ setUser }) {

 const [form, setForm] = useState({
     email: "",
     password: "",
   });

   const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async  (e) => {
    e.preventDefault();


    try {

       const res = await axios.post("/api/users/login", form);
       localStorage.setItem("token", res.data.token);
       setUser(res.data);
        navigate("/");

    } catch (error) {
      console.error("Error submitting form:", error);
    }
  }

  return (
    <div className="form-wrapper">
      <div className="form-card">
        <div className="form-inner">
          <div className="welcome-section">
            <h2 className="form-title">Welcome Back</h2>
            <p className="form-subtitle">Sign in to continue your journey</p>
          </div>
          <div className="form-body"> 

              <form onSubmit={handleSubmit} className="form-body" >
            <Input
            label="Email"
            type="email"
            name ="email" 
            placeholder="Enter your Email"
            required
            value={form.email}
            onChange={handleChange}
            
            />
            
            <Input 
            label="Password" 
            type="password" 
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password" 
            required
            />

            <button className="btn-sign mt-3" type="submit" >Log In</button>
            </form>
          </div>
          <div className="form-note-outside">
            Don't have an account? <a href="/register">Sign Up</a>
            
          </div>
        </div>
      </div>
    </div>              
  );
}
export default FormCard;
