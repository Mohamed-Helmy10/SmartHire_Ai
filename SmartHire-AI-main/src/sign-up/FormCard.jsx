import React, { useState } from "react";
import Input from "./Input";
import axios from "axios";
import { useNavigate } from "react-router-dom";

 function FormCard({ setUser }) {
  const [form, setForm] = useState({
    username: "",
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

       const res = await axios.post("/api/users/register", form);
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
          <div className="form-body">
            <form onSubmit={handleSubmit} className="form-body" >
            <Input 
            label="Username"
            name="username"
             placeholder="Enter your username" 
             value={form.username}
              onChange={handleChange}
               />

            <Input label="Email" name="email" type="email" placeholder="Enter your Email" value={form.email} onChange={handleChange} />
            <Input label="Password" name="password" placeholder="Enter your password" type="password" value={form.password} onChange={handleChange} />
            

            <button className="btn-sign mt-3">Sign Up</button>
            </form>
          </div>
          <div className="form-note-outside">
        Already have an account? <a href="/login">Log In</a>
      </div>
        </div>
        
      </div>
      
    </div>              
  );
}
export default FormCard;
