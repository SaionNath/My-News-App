import React from 'react';
import swimming from "../assets/swimming.png"
import classimg from "../assets/class.png"
import playimg from "../assets/playground.png"

const QZone = () => {
    return (
        <div className='bg-base-300 py-4 px-3 rounded-lg'>
            <h2 className='font-semibold mb-5'>QZone</h2>
            <div>
                <img src = {swimming} alt="" />
                <img src = {classimg} alt="" />
                <img src = {playimg} alt="" />
            </div>
        </div>
    );
};

export default QZone;