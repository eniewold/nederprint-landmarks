// Nieuwe Achtergracht 85 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180457",
  origin: [122433.31,486232.65],
  groundHeight: 43.768,
  groundSamplePoints: [[2.063,-6.845],[0.722,-7.245],[3.405,-6.444],[2.364,-7.851]],
  groundNapM: 0.778,
  parts: [
  {
    vertices: [
      [4.356,-4.748,-0.55],
      [-1.009,-6.349,-0.55],
      [-4.362,4.751,-0.55],
      [1.002,6.371,-0.55],
      [-1.009,-6.349,16.212],
      [4.356,-4.748,16.179],
      [1.002,6.371,15.424],
      [-4.362,4.751,15.458],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.006,-6.352],[4.36,-4.75]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.06,0.72],[4.25,6.3,0.65],[7.31,9.37,0.65],[10.38,12.43,0.65],[13.44,15.49,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.13,
    sill: false,
    ledge: 3.58,
    top: {"center":2.8,"width":4.52,"peak":18.66,"eave":15.98,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-85-amsterdam",
  name: "Nieuwe Achtergracht 85",
  description: "De gevel aan de waterzijde is circa 5,6 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02337/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
