import React, { useState } from "react";
import { use } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthContext";

const Register = () => {
  const { createUser, setUser, updateUser } = use(AuthContext);
  const [nameError, setNameError] = useState("");
  const navigate = useNavigate()

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const Name = form.name.value;
    if (Name.length < 5){
      return setNameError("Name should be more than 5 character")
    }
    else{
      setNameError("")
    }
    const URL = form.url.value;
    const Email = form.email.value;
    const Password = form.password.value;
    // console.log({ Name, URL, Email, Password });
    createUser(Email, Password)
    .then((result) => {
      const USER = result.user;
      // console.log(USER);
      updateUser({displayName: Name, PhotoURL: URL}).then(
        () => {
          setUser( {...USER, displayName: Name, PhotoURL: URL});
          navigate("/");
        })
        .catch((error) => {
      console.log(error.message);
      setUser(USER);
    })

    })
    .catch((error) => {
      alert(error.message);
      
    })
  };
  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-xl py-4 px-5">
        <h2 className="font-semibold text-2xl text-center">
          Register your account
        </h2>
        <div className="border-t border-gray-300 my-3"></div>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            <label className="label">Your Name</label>
            <input
              name="name"
              type="text"
              className="input"
              placeholder="Enter your name"
              required
            />

            {nameError && <p className="text-xs text-error">{nameError}</p>}

            <label className="label">Photo URL</label>
            <input
              name="url"
              type="text"
              className="input"
              placeholder="Enter your photo url"
              required
            />

            <label className="label">Email address</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Enter your email address"
              required
            />

            <label className="label">Password</label>
            <input
              name="password"
              type="password"
              className="input"
              placeholder="Enter your password"
              required
            />

            <button className="btn btn-neutral mt-4">Register</button>
            <div className="text-center pt-3">
              <p className="">
                Already Have An Account ?{" "}
                <Link
                  to="/auth/login"
                  className="text-secondary link link-hover"
                >
                  Login
                </Link>
              </p>
            </div>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Register;
