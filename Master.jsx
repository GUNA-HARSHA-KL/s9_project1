import React from 'react'

function Master() {
  return (
    <div>
         <div className="registration">
      <div className="Main">
        <h1>Event Registration</h1>

        <input type="text" placeholder="Enter your Full Name" />
        <input type="email" placeholder="Email id" />

        <h3>Select your category</h3>
        <input type="radio" id="faculty" name="category" />
        <label htmlFor="faculty">Faculty</label>

        <input type="radio" id="student" name="category" />
        <label htmlFor="student">Student</label>

        <h3>Select Year</h3>
        <select>
          <option>Select</option> 
          <option>2021</option>
          <option>2022</option>
          <option>2023</option>
          <option>2024</option>
          <option>2025</option>
        </select>

        <button className="btn-register">Register</button>
      </div>

    </div>
    </div>
  )
  
}

export default Master
