// Nieuwezijds Voorburgwal 172 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175584",
  origin: [121201.05,487492.55],
  groundHeight: 44.297,
  groundSamplePoints: [[5.046,-2.875],[5.522,-1.976],[4.569,-3.775],[5.974,-3.367]],
  groundNapM: 1.307,
  parts: [
  {
    vertices: [
      [-4.819,0.4,-0.55],
      [-2.842,4.049,-0.55],
      [4.807,-0.459,-0.55],
      [2.902,-4.057,-0.55],
      [2.722,0.77,-0.55],
      [3.788,-2.383,-0.55],
      [-3.749,2.375,-0.55],
      [-3.749,2.375,15.254],
      [-3.749,2.375,14.592],
      [2.178,-1.367,14.702],
      [2.279,-1.431,14.704],
      [2.279,-1.431,14.693],
      [2.722,0.77,11.347],
      [2.722,0.77,11.037],
      [-4.819,0.4,10.847],
      [-2.842,4.049,11.898],
      [2.902,-4.057,11.58],
      [3.788,-2.383,14.732],
      [4.807,-0.459,11.266],
    ],
    faces: [
      [4,2,5],
      [4,3,0],
      [4,6,1],
      [3,4,5],
      [4,0,6],
      [7,8,9],
      [11,9,10],
      [12,13,11],
      [11,10,12],
      [14,6,0],
      [6,14,8],
      [15,1,6],
      [8,7,15],
      [15,6,8],
      [1,15,13],
      [13,4,1],
      [14,0,3],
      [3,16,14],
      [5,17,16],
      [16,3,5],
      [2,18,5],
      [17,5,18],
      [13,12,18],
      [2,4,13],
      [13,18,2],
      [9,11,13],
      [15,7,9],
      [9,13,15],
      [8,16,9],
      [16,8,14],
      [10,16,17],
      [9,16,10],
      [10,17,12],
      [18,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.9,-4.043],[4.806,-0.444]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.33,0.72],[4.41,6.26,0.58],[7.16,9.0,0.58],[9.9,11.74,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.38,
    sill: true,
    ledge: 3.85,
    top: {"center":2.04,"width":2.99,"peak":14.77,"eave":12.23,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwezijds-voorburgwal-172-amsterdam",
  name: "Nieuwezijds Voorburgwal 172 (Amsterdam)",
  description: "Nieuwezijds Voorburgwal 172 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/12/27/TMX7316010203-002357/pano_0008_000235/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004690?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
