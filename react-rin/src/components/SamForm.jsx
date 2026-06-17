import React from 'react'

const SamForm = () => {
  return (
    <>
    <h1>Login Page</h1>
    <form>
        <label htmlFor="username">Username:</label>
        <input type="text" id="username" name="username"/>
        <br></br>
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password"/>
        <br></br>
        <label htmlFor="confirmpassword">Confirm Password:</label>
        <input type="password" id="password" username="password"/>
        <br></br>
        <button type="submit">Submit</button>
         
    </form>
    </>
  )
}

export default SamForm