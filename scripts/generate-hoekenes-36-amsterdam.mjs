// Hoekenes 36 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012077133",
  origin: [115037.76,485550.33],
  groundHeight: 41.888,
  groundSamplePoints: [[-6.042,-1.936],[-5.345,-4.146],[-6.74,0.274],[-7.044,-2.252]],
  groundNapM: -1.102,
  parts: [
  {
    vertices: [
      [6.169,-2.932,-0.55],
      [-3.359,-5.963,-0.55],
      [-6.15,2.877,-0.55],
      [1.93,5.532,-0.55],
      [3.32,5.976,-0.55],
      [-3.359,-5.963,5.394],
      [6.169,-2.932,5.381],
      [1.93,5.532,5.387],
      [-6.15,2.877,5.399],
      [3.32,5.976,5.385],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [6,1,0],
      [1,6,5],
      [2,8,7],
      [7,3,2],
      [5,2,1],
      [2,5,8],
      [3,7,9],
      [9,4,3],
      [4,9,6],
      [6,0,4],
      [8,5,7],
      [9,7,6],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.15,2.89],[-3.36,-5.95]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.4,0.72],[3.59,4.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.35,
    sill: false,
    ledge: 2.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-36-amsterdam",
  name: "Hoekenes 36",
  description: "De gevel aan de waterzijde is circa 9,27 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000326/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
