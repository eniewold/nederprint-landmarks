// John Fernhouthof 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246415",
  origin: [128389.91,485704.67],
  groundHeight: 43.82,
  groundSamplePoints: [[-5.133,0.022],[0.755,-5.01]],
  groundNapM: 0.83,
  parts: [
  {
    vertices: [
      [-6.328,-3.39,-0.55],
      [2.513,6.678,-0.55],
      [6.272,3.376,-0.55],
      [0.685,-3.065,-0.55],
      [-2.441,-6.63,-0.55],
      [2.513,6.678,12.064],
      [-6.328,-3.39,12.158],
      [-2.441,-6.63,12.161],
      [0.685,-3.065,12.128],
      [6.272,3.376,12.068],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [5,1,0],
      [0,6,5],
      [6,0,4],
      [4,7,6],
      [3,8,4],
      [7,4,8],
      [1,5,2],
      [9,2,5],
      [2,9,3],
      [8,3,9],
      [6,7,8],
      [9,5,8],
      [6,8,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.328,-3.386],[-2.442,-6.625]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.85,0.72],[4.04,5.84,0.65],[6.85,8.66,0.65],[9.67,11.48,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.12,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-4-amsterdam",
  name: "John Fernhouthof 4",
  description: "De gevel aan de waterzijde is circa 5,06 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000560/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
