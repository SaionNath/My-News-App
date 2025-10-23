import React from "react";
import { FaEye } from "react-icons/fa";
import { AiFillStar } from "react-icons/ai";
import { CiBookmark } from "react-icons/ci";
import { IoShareSocialOutline } from "react-icons/io5";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {
    id,
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
  } = news;

  const formattedDate = new Date(author.published_date).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "numeric", day: "numeric" }
  );

  return (
    <div className="card bg-base-100 border border-gray-200 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="bg-base-200 flex items-center justify-between px-4 pt-4">
        <div className="flex items-center justify-between gap-3">
            <div className="avatar">
                <div className="w-12 rounded-full">
                    <img src={author.img} alt={author.name} />
                </div>
            </div>
            <div>
                <h2 className="font-semibold">{author.name}</h2>
                <p className="text-sm text-gray-500">{formattedDate}</p>
            </div>
        </div>
        <div className="flex gap-5">
            <button className="hover:text-secondary"><CiBookmark /></button>     
            <button className="hover:text-success"><IoShareSocialOutline /></button>
        </div>
      </div>

      {/* Title */}
      <div className="px-4 pt-3">
        <h2 className="text-lg font-bold leading-snug hover:text-primary transition cursor-pointer">
          {title}
        </h2>
      </div>

      {/* Image */}
      <figure className="px-4 py-3">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-xl w-full h-48 object-cover"
        />
      </figure>

      {/* Details */}
      <div className="px-4">
        <p className="text-sm text-gray-600 line-clamp-3">{details}</p>
        <Link to = {`/newsDetails/${id}`} className="text-primary hover:text-secondary font-semibold mt-2">Read More</Link>
      </div>

      {/* Footer */}
      <div className="px-4 py-3">
        <div className="border-t border-gray-300 my-3"></div>
        <div className="flex justify-between items-center">
            <div className="flex items-center gap-1 text-orange-400">
            <AiFillStar className="text-lg" />
            <span className="font-semibold">{rating.number}</span>
            </div>

            <div className="flex items-center gap-1 text-gray-600">
            <FaEye />
            <span>{total_view}</span>
            </div>
      </div>
      </div>
    </div>
  );
};

export default NewsCard;
