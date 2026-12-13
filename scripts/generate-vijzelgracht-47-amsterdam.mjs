// Vijzelgracht 47 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175541",
  origin: [121228.81,485972.31],
  groundHeight: 44.274,
  groundSamplePoints: [[-5.215,1.122],[-5.448,0.064],[-4.982,2.18],[-6.24,1.348]],
  groundNapM: 1.284,
  parts: [
  {
    vertices: [
      [-4.361,-1.271,-0.55],
      [-3.43,2.961,-0.55],
      [3.366,1.56,-0.55],
      [3.137,0.457,-0.55],
      [4.497,0.175,-0.55],
      [3.885,-2.766,-0.55],
      [-3.922,0.729,-0.55],
      [4.34,-0.578,-0.55],
      [3.137,0.457,10.69],
      [3.366,1.56,8.867],
      [4.497,0.175,10.816],
      [-3.43,2.961,8.244],
      [-3.922,0.729,11.938],
      [4.34,-0.578,12.06],
      [3.885,-2.766,8.367],
      [-4.361,-1.271,8.558],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [3,5,0],
      [1,3,6],
      [5,3,7],
      [6,3,0],
      [2,9,3],
      [8,3,9],
      [3,8,4],
      [10,4,8],
      [11,1,6],
      [6,12,11],
      [1,11,2],
      [9,2,11],
      [4,10,7],
      [13,7,10],
      [7,13,14],
      [14,5,7],
      [15,6,0],
      [6,15,12],
      [14,0,5],
      [0,14,15],
      [9,11,8],
      [13,10,8],
      [12,8,11],
      [12,13,8],
      [12,14,13],
      [14,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.431,2.948],[-4.362,-1.284]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.59,0.72],[4.67,6.37,0.58],[7.27,8.97,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.33,
    sill: true,
    ledge: 3.83,
    top: {"center":2.17,"width":3.25,"peak":12.58,"eave":9.18,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "vijzelgracht-47-amsterdam",
  name: "Vijzelgracht 47 (Amsterdam)",
  description: "Vijzelgracht 47 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00128/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005291?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
