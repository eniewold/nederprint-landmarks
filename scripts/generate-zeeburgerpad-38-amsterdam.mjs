// Zeeburgerpad 38 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012102416",
  origin: [124208.95,486666.71],
  groundHeight: 43.623,
  groundSamplePoints: [[5.31,5.451],[-5.43,5.354]],
  groundNapM: 0.633,
  parts: [
  {
    vertices: [
      [-4.137,10.8,-0.55],
      [3.92,10.858,-0.55],
      [4.078,-10.771,-0.55],
      [-3.911,-10.892,-0.55],
      [-4.061,9.364,-0.55],
      [-4.121,9.362,-0.55],
      [3.92,10.858,7.264],
      [-4.137,10.8,7.312],
      [-4.121,9.362,7.311],
      [-4.061,9.364,7.311],
      [-3.911,-10.892,7.305],
      [4.078,-10.771,7.257],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [0,8,7],
      [8,5,4],
      [4,9,8],
      [10,4,3],
      [4,10,9],
      [11,3,2],
      [3,11,10],
      [1,6,11],
      [11,2,1],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.92,10.849],[-4.137,10.791]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.34,0.72],[4.53,6.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.23,
    sill: false,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-38-amsterdam",
  name: "Zeeburgerpad 38",
  description: "De gevel aan de waterzijde is circa 8,06 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000207/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
