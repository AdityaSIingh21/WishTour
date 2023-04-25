import React from "react";
import i from "../Components/Assets/1 (1).jpg";
import j from "../Components/Assets/2.jpg";
import k from "../Components/Assets/4.jpg";
import l from "../Components/Assets/6.jpg";
import "./Destination.css";
import DestinationData from "./DestinationData";

const Destination = () => {
  return (
    <div className="destination">
      <h1>Popular Destinations</h1>
      <p>Tours give you the oppurtunity to see a lot, within a time frame</p>
      <DestinationData
        className="first-des-reverse"
        heading="Taal Volcano,Batangas"
        text=" One of the most iconic views in Luzon ,Mt. Taal boasts a volcano
              inside a lake inside an island. If you fancy a closer look, the hike
              up to the crater is a mere 45 minutes,and is easy enough for
              beginners.Guides will assist you of th way and you'll see the
              particular enviroment found on an active volcano,including volcanic
              rocks and steam vents.The hike can be dusty and hot, so plan for an
              early morning trip,and then unwind with some bulalo before heading
              back home!"
        img1={i}
        img2={j}
      />
      <DestinationData
        className="first-des"
        heading="Taal Volcano,Batangas"
        text=" One of the most iconic views in Luzon ,Mt. Taal boasts a volcano
              inside a lake inside an island. If you fancy a closer look, the hike
              up to the crater is a mere 45 minutes,and is easy enough for
              beginners.Guides will assist you of th way and you'll see the
              particular enviroment found on an active volcano,including volcanic
              rocks and steam vents.The hike can be dusty and hot, so plan for an
              early morning trip,and then unwind with some bulalo before heading
              back home!"
        img1={i}
        img2={j}
      />
      <DestinationData
        className="first-des-reverse"
        heading="Taal Volcano,Batangas"
        text=" One of the most iconic views in Luzon ,Mt. Taal boasts a volcano
              inside a lake inside an island. If you fancy a closer look, the hike
              up to the crater is a mere 45 minutes,and is easy enough for
              beginners.Guides will assist you of th way and you'll see the
              particular enviroment found on an active volcano,including volcanic
              rocks and steam vents.The hike can be dusty and hot, so plan for an
              early morning trip,and then unwind with some bulalo before heading
              back home!"
        img1={i}
        img2={j}
      />
      <DestinationData
        className="first-des"
        heading="Taal Volcano,Batangas"
        text=" One of the most iconic views in Luzon ,Mt. Taal boasts a volcano
              inside a lake inside an island. If you fancy a closer look, the hike
              up to the crater is a mere 45 minutes,and is easy enough for
              beginners.Guides will assist you of th way and you'll see the
              particular enviroment found on an active volcano,including volcanic
              rocks and steam vents.The hike can be dusty and hot, so plan for an
              early morning trip,and then unwind with some bulalo before heading
              back home!"
        img1={k}
        img2={l}
      />
    </div>
  );
};

export default Destination;
