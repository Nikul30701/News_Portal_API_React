import React from "react";

const NewsCard = ({article}) => {
    return (
        <div>
            <img src={article.urlToImage || 'https://via.placeholder.com/150'} alt="News" />
            <h3>{article.title}</h3>
            <p>{article.description}</p>
            <a href={article.url} target="_blank" rel="noreferrer">Read More.</a>
        </div>
    )
}
 export default NewsCard;
