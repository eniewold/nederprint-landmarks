// Hobbemakade 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012109347",
  origin: [120869.75,485285.41],
  groundHeight: 44.109,
  groundSamplePoints: [[5.674,-1.521],[5.667,0.651],[5.682,-3.694],[6.724,-1.517]],
  groundNapM: 1.119,
  parts: [
  {
    vertices: [
      [-5.273,5.15,-0.55],
      [-0.702,6.456,-0.55],
      [4.309,2.805,-0.55],
      [4.34,-5.885,-0.55],
      [-3.262,-5.717,-0.55],
      [-3.275,-1.23,-0.55],
      [-3.262,-5.717,15.742],
      [4.34,-5.885,15.707],
      [-3.275,-1.23,15.734],
      [-5.273,5.15,15.733],
      [4.309,2.805,15.693],
      [-0.702,6.456,15.71],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [7,4,3],
      [4,7,6],
      [8,5,4],
      [4,6,8],
      [9,0,5],
      [5,8,9],
      [2,10,3],
      [7,3,10],
      [1,11,10],
      [10,2,1],
      [0,9,11],
      [11,1,0],
      [7,10,8],
      [8,6,7],
      [11,9,8],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.34,-5.871],[4.309,2.819]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.61,3.05,0.72],[4.44,6.4,0.65],[7.41,9.36,0.65],[10.37,12.33,0.65],[13.34,15.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.66,
    sill: false,
    ledge: 3.49,
  },
  {
    line: [[4.309,2.819],[-0.701,6.47]],
    margin: 0.5,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.97,0.65],[4.16,6.12,0.65],[7.13,9.08,0.65],[10.09,12.05,0.65],[13.06,15.02,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-58-amsterdam",
  name: "Hobbemakade 58",
  description: "De gevel aan de waterzijde is circa 8,69 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_09-27-21_00257/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
