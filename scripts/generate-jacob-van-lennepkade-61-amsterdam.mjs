// Jacob van Lennepkade 61 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153685",
  origin: [120066.16,486527.79],
  groundHeight: 43.697,
  groundSamplePoints: [[-3.31,7.108],[-4.486,6.56],[-2.134,7.656],[-3.754,8.059]],
  groundNapM: 0.707,
  parts: [
  {
    vertices: [
      [-5.091,4.801,-0.55],
      [-0.387,6.992,-0.55],
      [5.078,-4.785,-0.55],
      [0.399,-6.97,-0.55],
      [0.071,6.004,-0.55],
      [-3.025,5.763,-0.55],
      [-3.025,5.763,16.597],
      [-3.025,5.763,13.435],
      [-5.091,4.801,16.586],
      [-0.387,6.992,13.345],
      [0.399,-6.97,15.763],
      [5.078,-4.785,15.789],
      [0.071,6.004,16.014],
      [0.071,6.004,16.543],
    ],
    faces: [
      [4,2,3],
      [3,0,5],
      [5,1,4],
      [4,3,5],
      [0,8,7],
      [7,5,0],
      [6,7,8],
      [5,7,9],
      [9,1,5],
      [10,3,2],
      [2,11,10],
      [12,13,11],
      [2,4,11],
      [12,11,4],
      [10,0,3],
      [0,10,8],
      [7,6,12],
      [13,12,6],
      [1,9,4],
      [12,4,9],
      [10,11,13],
      [6,8,10],
      [10,13,6],
      [9,7,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.388,6.98],[-5.092,4.788]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.05,0.72],[5.13,7.5,0.58],[8.4,10.76,0.58],[11.66,14.02,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.66,
    sill: true,
    ledge: 4.57,
    top: {"center":2.59,"width":4.11,"peak":18.06,"eave":14.51,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-61-amsterdam",
  name: "Jacob van Lennepkade 61",
  description: "De gevel aan de waterzijde is circa 5,19 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01112/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
