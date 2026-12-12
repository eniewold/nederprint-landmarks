// Stadhouderskade 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166613",
  origin: [120973.22,485838.72],
  groundHeight: 43.616,
  groundSamplePoints: [[3.319,1.355],[2.834,2.479],[3.803,0.231],[4.283,1.77]],
  groundNapM: 0.626,
  parts: [
  {
    vertices: [
      [-3.061,1.398,-0.55],
      [1.042,3.204,-0.55],
      [3.047,-1.445,-0.55],
      [-1.022,-3.238,-0.55],
      [-0.884,2.356,-0.55],
      [1.127,-2.291,-0.55],
      [1.042,3.204,2.951],
      [-0.884,2.356,6.479],
      [3.047,-1.445,3.042],
      [-3.061,1.398,2.496],
      [-1.022,-3.238,2.628],
      [1.127,-2.291,6.56],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [1,6,2],
      [8,2,6],
      [0,9,4],
      [7,4,9],
      [9,0,3],
      [3,10,9],
      [8,5,2],
      [5,8,11],
      [10,3,5],
      [5,11,10],
      [6,7,8],
      [11,8,7],
      [9,11,7],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.048,-1.428],[1.11,3.069]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.17,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.81,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "stadhouderskade-46-amsterdam",
  name: "Stadhouderskade 46",
  description: "De gevel aan de waterzijde is circa 4,9 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-04_05-35-54_03458/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
