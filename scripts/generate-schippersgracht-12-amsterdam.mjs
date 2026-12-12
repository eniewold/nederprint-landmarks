// Schippersgracht 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181571",
  origin: [122602.68,487080.63],
  groundHeight: 45.393,
  groundSamplePoints: [[4.079,-3.725],[4.921,-2.866],[3.237,-4.585],[4.829,-4.46]],
  groundNapM: 2.403,
  parts: [
  {
    vertices: [
      [4.801,-1.05,-0.55],
      [1.432,-4.489,-0.55],
      [-4.754,1.043,-0.55],
      [-1.51,4.537,-0.55],
      [1.432,-4.489,12.506],
      [4.801,-1.05,12.711],
      [-1.51,4.537,12.89],
      [-4.754,1.043,12.684],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.43,-4.5],[4.799,-1.061]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.38,0.72],[4.46,6.33,0.58],[7.23,9.11,0.58],[10.01,11.88,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.52,
    sill: true,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "schippersgracht-12-amsterdam",
  name: "Schippersgracht 12",
  description: "De gevel aan de waterzijde is circa 4,81 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01567/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
