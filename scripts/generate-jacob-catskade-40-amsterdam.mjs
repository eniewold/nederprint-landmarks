// Jacob Catskade 40 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162619",
  origin: [120276.12,488330.36],
  groundHeight: 43.55,
  groundSamplePoints: [[2.712,-7.056],[1.542,-7.505],[3.881,-6.607],[3.088,-8.036]],
  groundNapM: 0.56,
  parts: [
  {
    vertices: [
      [-4.562,4.902,-0.55],
      [0.115,6.698,-0.55],
      [4.567,-4.897,-0.55],
      [-0.112,-6.693,-0.55],
      [4.052,-3.555,-0.55],
      [-0.637,-5.323,-0.55],
      [0.115,6.698,14.842],
      [-4.562,4.902,14.846],
      [-0.637,-5.323,13.441],
      [-0.637,-5.323,15.246],
      [-0.112,-6.693,13.264],
      [4.567,-4.897,13.271],
      [2.59,-5.517,13.284],
      [2.59,-5.517,15.293],
      [4.052,-3.555,13.445],
      [4.052,-3.555,15.243],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [10,5,3],
      [5,10,8],
      [10,3,2],
      [2,11,10],
      [13,8,12],
      [8,13,9],
      [14,15,13],
      [13,12,14],
      [1,6,14],
      [14,4,1],
      [15,14,6],
      [4,14,11],
      [11,2,4],
      [9,13,15],
      [6,7,9],
      [9,15,6],
      [12,8,10],
      [11,14,12],
      [12,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.111,-6.694],[4.567,-4.898]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.29,3.37,0.72],[4.42,6.47,0.58],[7.37,9.42,0.58],[10.76,12.8,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.29,
    sill: true,
    ledge: 4.14,
    top: {"center":2.51,"width":3.93,"peak":16.33,"eave":13.14,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-40-amsterdam",
  name: "Jacob Catskade 40",
  description: "De gevel aan de waterzijde is circa 5,01 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02085/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
