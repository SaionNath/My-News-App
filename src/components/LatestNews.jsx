import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center gap-2 bg-base-200 py-2 px-3'>
            <p className='bg-secondary text-white px-3 py-2'>Latest</p>

            <Marquee className='flex gap-5' pauseOnHover = {true} speed={50}>
                <p className='font-semibold'>Lareum10 nigga assfaq jjdjdhsdjfj jff jhuk iurt  ||  </p>
                <p className='font-semibold'>Lareum10 nigga assfaq jjdjdhsdjfj jff jhuk iurt  ||  </p>
                <p className='font-semibold'>Lareum10 nigga assfaq jjdjdhsdjfj jff jhuk iurt  ||   </p>
            </Marquee>
        </div>
    );
};

export default LatestNews;