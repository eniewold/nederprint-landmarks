// Herenmarkt 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179843",
  origin: [121228.01,488097.16],
  groundHeight: 44.161,
  groundSamplePoints: [[3.965,-1.58],[4.351,-0.667],[3.579,-2.493],[4.933,-1.989]],
  groundNapM: 1.171,
  parts: [
  {
    vertices: [
      [-1.999,2.88,-0.55],
      [3.495,0.767,-0.55],
      [1.951,-2.886,-0.55],
      [-3.444,-0.81,-0.55],
      [-2.657,1.201,-0.55],
      [2.772,-0.944,-0.55],
      [-1.999,2.88,9.346],
      [-2.657,1.201,12.202],
      [-3.444,-0.81,8.936],
      [3.495,0.767,9.197],
      [2.772,-0.944,12.139],
      [1.951,-2.886,8.953],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [1,9,5],
      [10,5,9],
      [8,3,2],
      [2,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [11,10,7],
      [7,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.95,-2.88],[3.494,0.772]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.58,0.72],[4.66,6.54,0.58],[7.44,9.32,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.96,
    sill: true,
    ledge: 4.1,
    top: {"center":1.98,"width":2.88,"peak":12.35,"eave":9.81,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herenmarkt-24-amsterdam",
  name: "Herenmarkt 24 (Amsterdam)",
  description: "Herenmarkt 24 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02594/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003534?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
