// Jacob van Lennepkade 26 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159399",
  origin: [120141.67,486631.69],
  groundHeight: 43.76,
  groundSamplePoints: [[3.478,-7.181],[4.887,-6.524],[2.069,-7.837],[3.921,-8.132]],
  groundNapM: 0.77,
  parts: [
  {
    vertices: [
      [5.726,-4.647,-0.55],
      [0.091,-7.272,-0.55],
      [-5.739,4.666,-0.55],
      [-0.061,7.244,-0.55],
      [4.937,-3.025,-0.55],
      [-0.938,-5.166,-0.55],
      [-0.938,-5.166,16.759],
      [-0.938,-5.166,16.387],
      [4.937,-3.025,16.399],
      [4.937,-3.025,16.724],
      [0.091,-7.272,16.376],
      [-5.739,4.666,16.487],
      [-0.061,7.244,16.441],
      [5.726,-4.647,16.391],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [10,5,1],
      [5,10,7],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [2,11,12],
      [12,3,2],
      [10,1,0],
      [0,13,10],
      [4,8,13],
      [13,0,4],
      [6,9,12],
      [12,11,6],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.09,-7.27],[5.725,-4.644]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,4.75,0.72],[5.27,8.06,0.58],[8.96,11.74,0.58],[12.64,15.42,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.34,
    sill: true,
    ledge: 4.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-26-amsterdam",
  name: "Jacob van Lennepkade 26",
  description: "De gevel aan de waterzijde is circa 6,22 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01515/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
