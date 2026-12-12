// Lijnbaansgracht 188 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174148",
  origin: [120374.69,486864.61],
  groundHeight: 43.428,
  groundSamplePoints: [[-5.416,-2.674],[-4.726,-4.332],[-6.106,-1.017],[-6.386,-3.078]],
  groundNapM: 0.438,
  parts: [
  {
    vertices: [
      [-5.549,1.156,-0.55],
      [2.787,5.465,-0.55],
      [5.568,-1.153,-0.55],
      [-2.79,-5.473,-0.55],
      [-1.232,3.388,-0.55],
      [1.446,-3.284,-0.55],
      [2.787,5.465,12.391],
      [-1.232,3.388,16.819],
      [5.568,-1.153,12.326],
      [-5.549,1.156,12.439],
      [-2.79,-5.473,12.571],
      [1.446,-3.284,16.868],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [4,7,6],
      [6,1,4],
      [1,6,8],
      [8,2,1],
      [0,9,4],
      [7,4,9],
      [9,0,3],
      [3,10,9],
      [8,5,2],
      [5,8,11],
      [10,3,5],
      [5,11,10],
      [6,7,8],
      [11,8,7],
      [7,9,11],
      [10,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.55,1.159],[-2.79,-5.47]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.04,0.72],[4.23,6.24,0.65],[7.25,9.25,0.65],[10.26,12.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.9,
    sill: false,
    ledge: 3.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-188-amsterdam",
  name: "Lijnbaansgracht 188",
  description: "De gevel aan de waterzijde is circa 7,18 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01792/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
