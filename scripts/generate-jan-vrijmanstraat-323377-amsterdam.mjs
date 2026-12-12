// Jan Vrijmanstraat 323–377 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  replacementIds: ["0363100012238345","0363100012242461"],
  id: "0363100012238345",
  origin: [129287.09,484330.89],
  groundHeight: 45.974,
  groundSamplePoints: [[-2.487,12.182],[-3.276,12.875]],
  groundNapM: 2.984,
  parts: [
  {
    vertices: [
      [-3.494,-16.927,-0.55],
      [-16.322,-5.61,-0.55],
      [3.478,16.925,-0.55],
      [16.322,5.635,-0.55],
      [-0.173,-13.146,-0.55],
      [11.782,0.465,-0.55],
      [16.322,5.635,11.99],
      [3.478,16.925,12.001],
      [-16.322,-5.61,12.004],
      [-3.494,-16.927,11.993],
      [11.782,0.465,15.073],
      [11.782,0.465,11.991],
      [1.371,9.492,11.999],
      [1.371,9.492,15.069],
      [-10.304,-3.798,12.001],
      [-10.304,-3.798,15.118],
      [-0.173,-13.146,15.123],
      [-0.173,-13.146,11.992],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [1,5,4],
      [5,1,2],
      [2,7,6],
      [6,3,2],
      [7,2,1],
      [1,8,7],
      [9,1,0],
      [1,9,8],
      [12,13,10],
      [10,11,12],
      [13,12,14],
      [14,15,13],
      [3,6,5],
      [11,5,6],
      [11,10,17],
      [4,5,11],
      [16,17,10],
      [17,4,11],
      [16,14,17],
      [14,16,15],
      [4,17,0],
      [9,0,17],
      [10,13,15],
      [15,16,10],
      [11,6,12],
      [9,17,14],
      [7,12,6],
      [8,9,14],
      [12,7,8],
      [8,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[16.321,5.634],[3.477,16.925]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.81,0.72],[4.0,5.76,0.65],[6.77,8.54,0.65],[9.55,11.31,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.95,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-vrijmanstraat-323377-amsterdam",
  name: "Jan Vrijmanstraat 323–377",
  description: "De gevel aan de waterzijde is circa 17,1 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000233/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
