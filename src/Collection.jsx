import React from "react";

export const Collection = ({ images, name }) => {
  return (
    <div className="collection">
      <img className="collection__big" src={images[0]} alt="Item" />
      <div className="collection__bottom">
        {images.slice(1, 4).map((url, index) => (
          <img
            key={url || index} // если url уникален — лучше использовать его
            className="collection__mini"
            src={url}
            alt={`Item ${index + 1}`}
          />
        ))}
      </div>
      <h4>{name}</h4>
    </div>
  );
};

