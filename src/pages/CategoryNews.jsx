import React, { useEffect, useState,  } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "../components/homeLayout/NewsCard";

const CategoryNews = () => {
  const { id } = useParams();
  const data = useLoaderData();

  //   console.log(data);
  const [categoryNews, setCtegoryNews] = useState([]);

  useEffect(() => {
    if (id == "0") {
      setCtegoryNews(data);
    }
    else if (id == "1") {
      const filterNews = data.filter(
        (news) => news.others.is_today_pick == true
      );
      setCtegoryNews(filterNews);
    }
    else {
      const filterNews = data.filter((news) => news.category_id == id);
    //   console.log(filterNews);
      setCtegoryNews(filterNews);
    }
    
  }, [data, id]);

  return (
    <div>
        <h2 className="font-semibold mb-5">
                Dragon News Home <span className="text-accent">(total <span className="text-secondary">
                    {categoryNews.length}</span> news found)</span>
        </h2>

        <div className="grid grid-cols-1 gap-3">
            {
                categoryNews.map(news => <NewsCard key={news.id} news={news}></NewsCard>)
            }
        </div>
    </div>
  );
};

export default CategoryNews;
