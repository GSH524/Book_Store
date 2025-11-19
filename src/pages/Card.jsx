import React from "react";

const Card = ({ url, title, description, price, rating }) => {
  return (
    <>
      <div className="col-sm-12 col-lg-3 col-md-3 mt-2">
        <div className="card">
          <img src={url} className="card-img-top " alt="" height={"400px"}/>
          <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{description.slice(0,50)}</p>
            <p className="card-text">{price}</p>
            <p className="card-text">{rating}⭐</p>
            <a href="#" className="btn btn-primary mx-4" onClick={()=>{alert(`${title} Is Add to Car`)}}>
              Add Card
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;
