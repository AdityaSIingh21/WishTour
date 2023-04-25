import React from "react";
import "./Trip.css";
import TripData from "./TripData";
import d from "../Components/Assets/kailash.jpg";
import e from "../Components/Assets/hu.jpg";
import f from "../Components/Assets/wha.jpg";
import a from "../Components/Assets/3.jpg";
import b from "../Components/Assets/2.jpg";
import c from "../Components/Assets/4.jpg";

import { unhover } from "@testing-library/user-event/dist/hover";

const Trip = () => {
  return (
    <div className="trip">
      <h1>Recent Trips</h1>
      <p>You can discover unique destination using Google Maps.</p>
      <div className="tripcard">
        <TripData
          imge={d}
          heading="Adi Kailash"
          text="The Adi Kailash Trek is a religious trek which takes you in the heart of the Kumaon Himalayas making it amongst 10 of the best hiking destinations in India. Standing at an elevation of 6310m in the district of Pithoragarh, it bears a close resemblance to the holy Mt. Kailash in Tibet, thus getting its name as Adi Kailash or Chhota Kailash. The trek is certainly not easy and requires some kind of experience in trekking. It commences from Tawaghat, which can be reached by road from Darchula."
        />
        <TripData
          imge={e}
          heading="Auli Gorson Bugyal"
          text="The Auli Gorson Bugyal Trek is one of the most famous treks in Uttarakhand. The trek takes you past the most beautiful places in the Garhwal Himalayas region. In the summer season, you go past meadows where small colourful flowering plants dance vigorously in the wind and delight your mind. The alpine forests with trees like deodar and oak are pleasing to the eyes and enhance the aesthetic appeal of the place in a big way."
        />
        <TripData
          imge={f}
          heading="Trip in Ghana"
          text="Indonesia,officially the Republic of Indonesia,is a country in Southest Asia and
           Oceania between the Indian and Pacific Ocean. It consists of over 17,000 islands, including sumatra,
           java,sulawesi,and parts of Borneo and New Guinea."
        />
      </div>
      <div className="tripcard">
        <TripData
          imge={a}
          heading="Trip in Paris"
          text="Indonesia,officially the Republic of Indonesia,is a country in Southest Asia and
           Oceania between the Indian and Pacific Ocean. It consists of over 17,000 islands, including sumatra,
           java,sulawesi,and parts of Borneo and New Guinea."
        />
        <TripData
          imge={b}
          heading="Trip in Indonesia"
          text="Indonesia,officially the Republic of Indonesia,is a country in Southest Asia and
           Oceania between the Indian and Pacific Ocean. It consists of over 17,000 islands, including sumatra,
           java,sulawesi,and parts of Borneo and New Guinea."
        />
        <TripData
          imge={c}
          heading="Trip in Ghana"
          text="Indonesia,officially the Republic of Indonesia,is a country in Southest Asia and
           Oceania between the Indian and Pacific Ocean. It consists of over 17,000 islands, including sumatra,
           java,sulawesi,and parts of Borneo and New Guinea."
        />
      </div>
    </div>
  );
};

export default Trip;
