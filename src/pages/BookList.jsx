import React from "react";
import Items from "../data/ItemData";
import Card from "./Card";

const BookList = () => {
  return (
    <>
     <div className="container my-5">
      <div className="row g-4 justify-content-center">

        {Items.map((ele, i) => (
            <Card  key={i} {...ele} />
        ))}

      </div>
    </div>
    </>
  );
};

export default BookList;