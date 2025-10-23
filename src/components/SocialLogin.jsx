import React from 'react';
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

const SocialLogin = () => {
    return (
        <div>
            <h2 className='font-semibold mb-5'>Login With</h2>
            <div className='mt-4 space-y-3'>
                <button className='btn btn-outline btn-success w-full'><FcGoogle size={22} />Login with google</button>
                <button className='btn btn-outline btn-primary w-full'><FaGithub size={22} />Login with github</button>
            </div>
        </div>
    );
};

export default SocialLogin;
