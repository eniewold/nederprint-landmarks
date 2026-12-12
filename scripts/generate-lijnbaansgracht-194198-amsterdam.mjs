// Lijnbaansgracht 194–198 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174469",
  origin: [120392.27,486825.58],
  groundHeight: 43.294,
  groundSamplePoints: [[-6.229,-3.131],[-6.969,-1.339],[-5.489,-4.923],[-7.199,-3.531]],
  groundNapM: 0.304,
  parts: [
  {
    vertices: [
      [-6.461,0.965,-0.55],
      [3.526,6.129,-0.55],
      [6.499,-0.839,-0.55],
      [-3.501,-6.204,-0.55],
      [-2.49,-5.662,-0.55],
      [-5.411,1.508,-0.55],
      [-5.411,1.508,15.616],
      [-6.461,0.965,12.243],
      [3.526,6.129,15.613],
      [6.499,-0.839,15.652],
      [-3.501,-6.204,12.388],
      [-2.49,-5.662,15.656],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,2],
      [9,2,8],
      [7,0,3],
      [3,10,7],
      [10,3,4],
      [4,11,10],
      [9,4,2],
      [4,9,11],
      [7,11,6],
      [11,7,10],
      [8,6,9],
      [11,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.461,0.969],[-3.501,-6.2]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.31,3.03,0.72],[4.67,6.89,0.65],[7.39,9.61,0.65],[10.62,12.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.75,
    sill: false,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-194198-amsterdam",
  name: "Lijnbaansgracht 194–198",
  description: "De gevel aan de waterzijde is circa 7,76 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01801/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
