// Nassaukade 102 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158210",
  origin: [120148.67,487626.19],
  groundHeight: 43.555,
  groundSamplePoints: [[8.627,-3.391],[8.061,-4.847],[9.193,-1.935],[9.606,-3.771]],
  groundNapM: 0.565,
  parts: [
  {
    vertices: [
      [-6.244,5.804,-0.55],
      [8.505,-0.0,-0.55],
      [6.242,-5.824,-0.55],
      [-8.503,-0.006,-0.55],
      [-6.47,5.224,-0.55],
      [-5.858,-1.05,-0.55],
      [6.71,-4.619,-0.55],
      [6.71,-4.619,16.168],
      [6.71,-4.619,15.521],
      [8.505,-0.0,16.56],
      [6.242,-5.824,14.117],
      [-5.391,0.069,16.367],
      [-5.391,0.069,15.497],
      [-8.503,-0.006,10.242],
      [-5.858,-1.05,10.504],
      [-5.391,0.069,10.497],
      [-5.858,-1.05,14.181],
      [-6.244,5.804,16.81],
      [-3.635,4.275,16.726],
      [-3.635,4.275,10.474],
      [-6.47,5.224,10.201],
      [-6.47,5.224,16.761],
    ],
    faces: [
      [5,0,1],
      [6,2,5],
      [5,3,4],
      [5,1,6],
      [0,5,4],
      [1,9,8],
      [8,6,1],
      [7,8,9],
      [6,8,10],
      [10,2,6],
      [7,12,8],
      [12,7,11],
      [13,3,5],
      [5,14,13],
      [16,15,14],
      [15,16,12],
      [0,17,9],
      [9,1,0],
      [14,5,2],
      [14,10,16],
      [10,14,2],
      [12,19,15],
      [12,11,18],
      [19,12,18],
      [20,4,3],
      [3,13,20],
      [21,20,19],
      [19,18,21],
      [20,0,4],
      [20,21,17],
      [0,20,17],
      [12,10,8],
      [10,12,16],
      [13,14,15],
      [19,20,15],
      [13,15,20],
      [11,7,18],
      [17,21,18],
      [9,18,7],
      [9,17,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.237,-5.814],[8.5,0.01]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.32,0.72],[4.4,6.31,0.58],[7.21,9.11,0.58],[10.01,11.91,0.58],[12.81,14.71,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.35,
    sill: true,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-102-amsterdam",
  name: "Nassaukade 102",
  description: "De gevel aan de waterzijde is circa 6,25 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01459/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
