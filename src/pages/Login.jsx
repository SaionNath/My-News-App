import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthContext";

const Login = () => {
  const {LogIn} = use(AuthContext);
  const location = useLocation()
  // console.log(location);
  const navigate = useNavigate()
  const [error, setError] = useState("")
  
  const handleLogIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const Email = form.email.value;
    const Password = form.password.value;
    // console.log({Email, Password});
    LogIn(Email, Password)
    .then((result) => {
    // console.log(result.user);
    navigate(`${location.state ? location.state : "/"}` )
  })
  .catch((error) => {
    setError(error.code)
    // alert(error.message);
  });
  }
  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-xl py-4 px-5">
        <h2 className="font-semibold text-2xl text-center">Login your account</h2>
        <div className="border-t border-gray-300 my-3"></div>
        <form onSubmit={handleLogIn} className="card-body">
          <fieldset className="fieldset">

            <label className="label">Email address</label>
            <input name = "email" type="email" className="input" placeholder="Enter your email address" required />

            <label className="label">Password</label>
            <input name = "password" type="password" className="input" placeholder="Enter your password" required />

            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>

            {
              error && <p className="text-red-400 text-xs">{error}</p>
            }
            <button type="submit" className="btn btn-neutral mt-4">Login</button>
            <div className="text-center pt-3">
              <p className="">Don't Have An Account ? <Link to = '/auth/register' className="text-secondary link link-hover">Register</Link></p>
            </div>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Login;
