import React from 'react';
import { FaFacebook } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaInstagram } from "react-icons/fa";

const FindUs = () => {
    return (
        <div>
            <h2 className='font-semibold'>Find us on</h2>
            <div className='mt-5'>
                <div className="join join-vertical w-full">
                    <button className="btn bg-base-100 justify-start join-item"><FaFacebook />Facebook</button>
                    <button className="btn bg-base-100 justify-start join-item"><BsTwitterX />Twitter</button>
                    <button className="btn bg-base-100 justify-start join-item"><FaInstagram />Instagram</button>
                </div>
            </div>
        </div>
    );
};

export default FindUs;