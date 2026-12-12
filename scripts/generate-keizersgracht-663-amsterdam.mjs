// Keizersgracht 663 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178682",
  origin: [121562.97,486312.82],
  groundHeight: 44.24,
  groundSamplePoints: [[1.123,-3.717],[0.354,-3.975],[1.892,-3.458],[1.458,-4.712]],
  groundNapM: 1.25,
  parts: [
  {
    vertices: [
      [-0.846,-2.941,-0.55],
      [-1.549,-0.16,-0.55],
      [-2.066,2.528,-0.55],
      [0.873,2.609,-0.55],
      [2.231,-1.908,-0.55],
      [-1.549,-0.16,10.869],
      [-0.846,-2.941,10.884],
      [2.231,-1.908,10.903],
      [-2.066,2.528,10.855],
      [0.873,2.609,10.876],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [5,1,0],
      [0,6,5],
      [6,0,4],
      [4,7,6],
      [8,2,1],
      [1,5,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [7,4,9],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.845,-2.954],[2.231,-1.92]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.13,0.72],[4.21,5.7,0.58],[6.6,8.09,0.58],[8.99,10.49,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.85,
    sill: true,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-663-amsterdam",
  name: "Keizersgracht 663",
  description: "De gevel aan de waterzijde is circa 3,25 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01036/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
