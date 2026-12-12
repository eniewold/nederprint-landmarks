// Jacob van Lennepkade 177 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160345",
  origin: [119374.16,486238.24],
  groundHeight: 44.332,
  groundSamplePoints: [[-2.38,6.193],[-1.21,6.642],[-3.549,5.743],[-2.756,7.173]],
  groundNapM: 1.342,
  parts: [
  {
    vertices: [
      [4.235,-4.035,-0.55],
      [-0.444,-5.835,-0.55],
      [-4.236,4.023,-0.55],
      [0.444,5.819,-0.55],
      [-0.444,-5.835,13.253],
      [4.235,-4.035,13.285],
      [0.444,5.819,13.438],
      [-4.236,4.023,13.406],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.444,5.831],[-4.235,4.034]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.44,0.72],[4.63,6.75,0.65],[7.76,9.88,0.65],[10.89,13.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.37,
    sill: false,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-177-amsterdam",
  name: "Jacob van Lennepkade 177",
  description: "De gevel aan de waterzijde is circa 5,01 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00410/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
