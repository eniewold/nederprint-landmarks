// Admiralengracht 174 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012082135",
  origin: [118903.21,487126.69],
  groundHeight: 43.827,
  groundSamplePoints: [[-6.841,-1.316],[-6.576,-2.807],[-7.106,0.176],[-7.875,-1.499]],
  groundNapM: 0.837,
  parts: [
  {
    vertices: [
      [-6.04,1.896,-0.55],
      [5.737,3.986,-0.55],
      [6.241,1.153,-0.55],
      [4.783,0.894,-0.55],
      [5.338,-2.238,-0.55],
      [-4.982,-4.07,-0.55],
      [5.737,3.986,13.051],
      [-6.04,1.896,13.234],
      [-4.982,-4.07,13.141],
      [5.338,-2.238,12.981],
      [4.783,0.894,13.03],
      [6.241,1.153,13.007],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,6],
      [6,1,0],
      [9,5,4],
      [5,9,8],
      [3,10,9],
      [9,4,3],
      [11,3,2],
      [3,11,10],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.041,1.903],[-4.982,-4.063]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.1,0.72],[4.29,6.34,0.65],[7.35,9.41,0.65],[10.42,12.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.11,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-174-amsterdam",
  name: "Admiralengracht 174",
  description: "De gevel aan de waterzijde is circa 6,06 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track68_Sphere_00006/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
