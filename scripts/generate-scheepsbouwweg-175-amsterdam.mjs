// Scheepsbouwweg 175 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249193",
  origin: [121830.64,491192.62],
  groundHeight: 44.229,
  groundSamplePoints: [[8.881,-2.465],[8.587,-3.524],[9.175,-1.406],[7.869,-2.184]],
  groundNapM: 1.239,
  parts: [
  {
    vertices: [
      [5.98,-3.926,-0.55],
      [-7.128,-0.306,-0.55],
      [-5.944,3.977,-0.55],
      [7.157,0.31,-0.55],
      [-3.774,3.37,-0.55],
      [-4.761,-0.959,-0.55],
      [7.157,0.31,6.91],
      [-3.774,3.37,3.524],
      [-3.774,3.37,6.762],
      [-4.761,-0.959,3.568],
      [-4.761,-0.959,6.619],
      [-7.128,-0.306,3.595],
      [5.98,-3.926,6.765],
      [-5.944,3.977,3.549],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [10,7,9],
      [7,10,8],
      [9,1,5],
      [1,9,11],
      [3,6,12],
      [12,0,3],
      [13,2,1],
      [1,11,13],
      [9,5,0],
      [9,12,10],
      [12,9,0],
      [2,13,7],
      [7,4,2],
      [6,8,10],
      [10,12,6],
      [11,9,7],
      [7,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.98,-3.941],[7.157,0.295]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.1,0.72],[4.29,6.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.75,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-175-amsterdam",
  name: "Scheepsbouwweg 175",
  description: "De gevel aan de waterzijde is circa 4,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01426/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
