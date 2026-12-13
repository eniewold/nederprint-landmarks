// Tweede Bloemdwarsstraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169830",
  origin: [120419.86,487457.08],
  groundHeight: 43.154,
  groundSamplePoints: [[6.808,2.475],[7.178,1.493],[6.438,3.456],[7.79,2.846]],
  groundNapM: 0.164,
  parts: [
  {
    vertices: [
      [4.807,3.952,-0.55],
      [6.289,0.025,-0.55],
      [-2.006,-2.974,-0.55],
      [-3.437,0.973,-0.55],
      [-2.793,-0.803,-0.55],
      [5.51,2.09,-0.55],
      [5.51,2.09,12.712],
      [4.807,3.952,9.104],
      [6.289,0.025,8.796],
      [-3.437,0.973,9.197],
      [-2.006,-2.974,8.524],
      [-2.793,-0.803,12.624],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [3,9,7],
      [7,0,3],
      [10,2,1],
      [1,8,10],
      [9,3,4],
      [4,11,9],
      [10,4,2],
      [4,10,11],
      [6,7,11],
      [9,11,7],
      [6,10,8],
      [10,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.286,0.035],[4.804,3.961]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.12,0.72],[4.31,6.33,0.65],[7.34,9.37,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.01,
    sill: false,
    ledge: 3.64,
    top: {"center":2.1,"width":3.12,"peak":12.5,"eave":9.86,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-bloemdwarsstraat-16-amsterdam",
  name: "Tweede Bloemdwarsstraat 16 (Amsterdam)",
  description: "Tweede Bloemdwarsstraat 16 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00597/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002569?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
