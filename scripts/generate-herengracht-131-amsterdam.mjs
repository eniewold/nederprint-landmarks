// Herengracht 131 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167682",
  origin: [121087.16,487647.54],
  groundHeight: 43.617,
  groundSamplePoints: [[-5.118,3.326],[-5.855,2.099],[-4.38,4.553],[-6.018,3.867]],
  groundNapM: 0.627,
  parts: [
  {
    vertices: [
      [-5.435,0.184,-0.55],
      [-2.486,5.092,-0.55],
      [5.552,-0.436,-0.55],
      [2.42,-4.965,-0.55],
      [-4.013,2.551,-0.55],
      [4.058,-2.597,-0.55],
      [-2.486,5.092,6.531],
      [-4.013,2.551,10.86],
      [5.552,-0.436,7.21],
      [-5.435,0.184,6.633],
      [2.42,-4.965,6.633],
      [4.058,-2.597,11.041],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [6,1,4],
      [4,7,6],
      [1,6,2],
      [8,2,6],
      [9,4,0],
      [4,9,7],
      [3,9,0],
      [9,3,10],
      [2,8,5],
      [11,5,8],
      [5,11,10],
      [10,3,5],
      [6,7,11],
      [11,8,6],
      [10,11,7],
      [7,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.486,5.085],[-5.435,0.177]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.99,0.72],[5.07,6.77,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 7.41,
    sill: true,
    ledge: 4.51,
    top: {"center":2.86,"width":4.65,"peak":12.5,"eave":7.26,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-131-amsterdam",
  name: "Herengracht 131",
  description: "De gevel aan de waterzijde is circa 5,73 m breed met halsgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00790/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
