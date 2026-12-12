// Nassaukade 73 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164521",
  origin: [120217.41,487797.31],
  groundHeight: 43.489,
  groundSamplePoints: [[7.534,-2.971],[6.984,-4.367],[8.084,-1.575],[8.511,-3.356]],
  groundNapM: 0.499,
  parts: [
  {
    vertices: [
      [-5.176,5.254,-0.55],
      [7.383,0.305,-0.55],
      [5.182,-5.278,-0.55],
      [-7.376,-0.328,-0.55],
      [-6.152,2.779,-0.55],
      [5.966,0.863,-0.55],
      [4.266,-4.916,-0.55],
      [5.966,0.863,15.152],
      [-5.176,5.254,15.218],
      [7.383,0.305,12.873],
      [5.966,0.863,15.419],
      [-6.152,2.779,15.631],
      [-6.152,2.779,15.137],
      [5.253,-1.56,15.104],
      [5.253,-1.56,15.541],
      [-7.376,-0.328,14.72],
      [5.182,-5.278,13.02],
      [4.266,-4.916,14.667],
      [5.696,-0.054,15.3],
    ],
    faces: [
      [4,0,5],
      [6,1,2],
      [6,3,4],
      [1,6,5],
      [5,6,4],
      [0,8,7],
      [7,5,0],
      [7,10,9],
      [1,5,9],
      [7,9,5],
      [14,12,13],
      [12,14,11],
      [15,4,3],
      [4,15,12],
      [1,9,2],
      [16,2,9],
      [17,3,6],
      [3,17,15],
      [16,6,2],
      [6,16,17],
      [12,0,4],
      [12,11,8],
      [0,12,8],
      [10,7,18],
      [13,18,14],
      [12,15,13],
      [17,13,15],
      [8,11,18],
      [18,7,8],
      [14,18,11],
      [10,18,9],
      [16,9,13],
      [13,17,16],
      [18,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.178,-5.267],[7.378,0.315]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.77,0.72],[4.85,7.01,0.58],[7.91,10.06,0.58],[10.96,13.12,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.76,
    sill: true,
    ledge: 4.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-73-amsterdam",
  name: "Nassaukade 73",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01422/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
