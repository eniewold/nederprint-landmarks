// Moestuinlaan 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012106158",
  origin: [121903.93,491271.8],
  groundHeight: 44.527,
  groundSamplePoints: [[-3.127,2.476],[-2.006,3.897],[-4.249,1.055],[-3.952,3.127]],
  groundNapM: 1.537,
  parts: [
  {
    vertices: [
      [-0.174,-4.468,-0.55],
      [-4.31,-1.186,-0.55],
      [0.175,4.497,-0.55],
      [4.304,1.219,-0.55],
      [0.175,4.497,9.08],
      [-4.31,-1.186,9.125],
      [-0.174,-4.468,9.069],
      [4.304,1.219,9.024],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [6,1,0],
      [1,6,5],
      [3,7,0],
      [6,0,7],
      [4,2,1],
      [1,5,4],
      [2,4,7],
      [7,3,2],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.175,4.482],[-4.31,-1.202]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.8,0.72],[3.99,5.69,0.65],[6.7,8.4,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.04,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "moestuinlaan-7-amsterdam",
  name: "Moestuinlaan 7",
  description: "De gevel aan de waterzijde is circa 7,24 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00359/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
