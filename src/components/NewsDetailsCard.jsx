import React from 'react';
import { FaArrowLeftLong } from 'react-icons/fa6';
import { Link } from 'react-router';

const NewsDetailsCard = ({news}) => {
    // console.log(news);

    const {
    // id,
    category_id,
    title,
    thumbnail_url,
    details,
  } = news;
    
    return (
        <div className='space-y-5 bg-base-100 border border-gray-200 shadow-md p-4'>
            <figure className="px-2">
                <img
                src={thumbnail_url} alt={title}
                className="rounded-lg w-full h-[400px] object-cover"/>
            </figure>

            {/* Title */}
            <div className="px-2">
                <h2 className="text-lg font-bold leading-snug hover:text-primary transition cursor-pointer">
                {title}
                </h2>
            </div>

            {/* Details */}
            <div className="px-2 text-justify">
                <p className="text-sm text-accent">{details}</p>
            </div>
            <Link to = {`/category/${category_id}`} className='btn btn-secondary'><FaArrowLeftLong />All news in this category</Link>
        </div>
    );
};

export default NewsDetailsCard;