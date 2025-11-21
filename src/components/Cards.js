import React from "react";

function Cards(props) {
  return (
    <div className="card">
      <img
        className="card-image"
        src={require(`../images/${props.item.img}`)}
      />
      <div className="card-details">
        <div className="details-top">
          <img
            className="marker"
            src={require("../images/locationmarker.png")}
          />
          <h3 className="details-location">{props.item.location}</h3>
          <a className="details-link" href={props.item.googleMapsLink}>View on Google Maps</a>
        </div>
        <h1 className="details-title">{props.item.title}</h1>
        <h3 className="details-date">
          {props.item.date.startDate} - {props.item.date.endDate}
        </h3>
        <p className="details-description">{props.item.description}</p>
      </div>
    </div>
  );
}

export default Cards;
