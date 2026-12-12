// Bottelierplein 2–4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012149457",
  origin: [125161.66,487228.3],
  groundHeight: 43.461,
  groundSamplePoints: [[5.17,-3.153],[-3.781,-4.726]],
  groundNapM: 0.471,
  parts: [
  {
    vertices: [
      [4.534,-7.335,-0.55],
      [-1.757,-8.439,-0.55],
      [-4.534,7.319,-0.55],
      [1.758,8.422,-0.55],
      [-2.95,7.598,-0.55],
      [-0.326,-8.188,-0.55],
      [1.758,8.422,10.088],
      [-2.95,7.598,10.052],
      [4.534,-7.335,10.055],
      [-4.534,7.319,11.685],
      [-1.757,-8.439,11.692],
      [-0.326,-8.188,10.017],
      [-0.326,-8.188,11.708],
      [-2.95,7.598,11.704],
    ],
    faces: [
      [5,2,4],
      [4,3,0],
      [2,5,1],
      [4,0,5],
      [4,7,3],
      [6,3,7],
      [3,6,8],
      [8,0,3],
      [9,2,1],
      [1,10,9],
      [11,1,5],
      [11,12,10],
      [1,11,10],
      [2,9,7],
      [7,4,2],
      [13,7,9],
      [7,13,12],
      [12,11,7],
      [11,5,0],
      [0,8,11],
      [9,10,12],
      [12,13,9],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.757,-8.431],[4.534,-7.327]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.12,0.72],[4.31,6.33,0.65],[7.34,9.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.0,
    sill: false,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "bottelierplein-24-amsterdam",
  name: "Bottelierplein 2–4",
  description: "De gevel aan de waterzijde is circa 6,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_001514/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
