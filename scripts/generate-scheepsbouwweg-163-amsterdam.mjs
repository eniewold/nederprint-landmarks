// Scheepsbouwweg 163 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249178",
  origin: [121822.25,491157.12],
  groundHeight: 44.235,
  groundSamplePoints: [[7.512,-2.088],[7.812,-1.005],[7.212,-3.171],[6.5,-1.807]],
  groundNapM: 1.245,
  parts: [
  {
    vertices: [
      [-5.804,-0.708,-0.55],
      [-4.602,3.622,-0.55],
      [5.799,0.734,-0.55],
      [4.599,-3.597,-0.55],
      [-2.695,-1.571,-0.55],
      [-1.554,2.775,-0.55],
      [-5.804,-0.708,3.568],
      [-2.695,-1.571,3.511],
      [-1.554,2.775,6.87],
      [-1.554,2.775,3.529],
      [-2.695,-1.571,6.875],
      [4.599,-3.597,6.977],
      [-4.602,3.622,3.586],
      [5.799,0.734,6.973],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [0,7,6],
      [10,9,7],
      [9,10,8],
      [7,4,3],
      [7,11,10],
      [11,7,3],
      [6,1,0],
      [1,6,12],
      [2,13,3],
      [11,3,13],
      [1,12,9],
      [9,5,1],
      [9,8,13],
      [2,5,9],
      [9,13,2],
      [6,7,9],
      [9,12,6],
      [10,11,13],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.599,-3.612],[5.799,0.718]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.93,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-163-amsterdam",
  name: "Scheepsbouwweg 163",
  description: "De gevel aan de waterzijde is circa 4,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00388/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
