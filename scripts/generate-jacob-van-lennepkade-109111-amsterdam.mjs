// Jacob van Lennepkade 109–111 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012121365",
  origin: [119524.38,486296.27],
  groundHeight: 43.686,
  groundSamplePoints: [[-2.501,6.458],[-6.18,5.028],[1.179,7.888],[-2.881,7.436]],
  groundNapM: 0.696,
  parts: [
  {
    vertices: [
      [-9.37,2.329,-0.55],
      [5.346,8.047,-0.55],
      [9.377,-2.36,-0.55],
      [-5.339,-8.078,-0.55],
      [5.346,8.047,16.42],
      [-9.37,2.329,16.482],
      [9.377,-2.36,16.485],
      [-5.339,-8.078,16.547],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.347,8.059],[-9.37,2.34]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.11,0.72],[4.3,6.41,0.65],[7.42,9.52,0.65],[10.53,12.64,0.65],[13.65,15.75,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.39,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-109111-amsterdam",
  name: "Jacob van Lennepkade 109–111",
  description: "De gevel aan de waterzijde is circa 15,79 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00443/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
