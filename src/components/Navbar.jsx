import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import logimg from '../assets/user.png'
import { AuthContext } from '../provider/AuthContext';

const Navbar = () => {
    const {user, logOut} = use(AuthContext)

    const handleLogout = () => {
        logOut()
        .then(() => {
        alert("Sign-out successful")
        })
        .catch((error) => {
        console.log(error.message);
        });
        
    }
    return (
        <div className='flex items-center justify-between '>
            <div>{user && user.email}</div>
            <div className='flex items-center gap-3 text-accent'>
                <NavLink to = '/'>Home</NavLink>
                <NavLink to = '/about'>About</NavLink>
                <NavLink to = '/career'>Career</NavLink>
            </div>
            <div className='flex gap-3'>
                <img src={`${user? user.photoURL : logimg}`} alt="" />
                {
                    user ? 
                    (<button onClick={handleLogout} className='btn btn-primary px-5'>Log out</button>):
                    (<Link to = '/auth/login' className='btn btn-primary px-5'>Login</Link>)
                }
            </div>
        </div>
    );
};

export default Navbar;