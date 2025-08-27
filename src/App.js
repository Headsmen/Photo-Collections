import React, { useEffect, useState } from "react";
import "./index.scss";
import { Collection } from "./Collection";

const categories = [
  { name: "Все" },
  { name: "Море" },
  { name: "Горы" },
  { name: "Архитектура" },
  { name: "Города" },
];

const App = () => {
  const [categoryId, setCategoryId] = useState(0);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [searchValue, setSearchValue] = useState("");
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        setIsLoading(true);
        const categoryQuery = categoryId ? `category=${categoryId}` : "";
        const response = await fetch(
          `https://68a77452639c6a54e9a21087.mockapi.io/photo_collections?page=${page}&limit=3&${categoryQuery}`
        );
        const data = await response.json();
        setCollections(data);
      } catch (error) {
        console.warn(error);
        alert("Ошибка при получении данных");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCollections();
  }, [categoryId, page]);

  const handleSearchChange = (event) => {
    setSearchValue(event.target.value);
  };

  const handleCategoryClick = (index) => {
    setCategoryId(index);
  };

  const handlePageClick = (index) => {
    setPage(index + 1);
  };

  const filteredCollections = collections
    .filter((obj) => Array.isArray(obj.photos) && obj.photos.length >= 4)
    .filter((obj) =>
      obj.name.toLowerCase().includes(searchValue.toLowerCase())
    );

  return (
    <div className="App">
      <h1>Моя коллекция фотографий</h1>

      <div className="top">
        <ul className="tags">
          {categories.map((category, index) => (
            <li
              key={category.name}
              onClick={() => handleCategoryClick(index)}
              className={categoryId === index ? "active" : ""}
            >
              {category.name}
            </li>
          ))}
        </ul>

        <input
          value={searchValue}
          onChange={handleSearchChange}
          className="search-input"
          placeholder="Поиск по названию"
        />
      </div>

      <div className="content">
        {isLoading ? (
          <h2>Идёт загрузка...</h2>
        ) : (
          filteredCollections.map((obj) => (
            <Collection key={obj.name} name={obj.name} images={obj.photos} />
          ))
        )}
      </div>

      <ul className="pagination">
        {Array.from({ length: 5 }, (_, index) => (
          <li
            key={index}
            onClick={() => handlePageClick(index)}
            className={page === index + 1 ? "active" : ""}
          >
            {index + 1}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;