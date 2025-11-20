import React from "react";

function Cards(props) {
  return (
    <div className="card">
      <img className="card-image" src={require(`../images/${props.item.img}`)} />
      <div className="card-details">
        <div className="details-top">
        <img className="marker" src={require("../images/locationmarker.png")} />
        <h3>{props.item.location}</h3>
        <a href={props.item.googleMapsLink}>View on Google Maps</a>
        </div>
        <h1>{props.item.title}</h1>
        <h3>{props.item.date.startDate} - {props.item.date.endDate}</h3>
        <p>{props.item.description}</p>
      </div>
    </div>
  );
}

export default Cards;
