// Haringvlietstraat 28 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012117127",
  origin: [120861.3,484269.29],
  groundHeight: 43.719,
  groundSamplePoints: [[-6.324,0.571],[-6.548,-1.919],[-6.1,3.062],[-7.37,0.665]],
  groundNapM: 0.729,
  parts: [
  {
    vertices: [
      [4.518,-5.428,-0.55],
      [-5.43,-4.525,-0.55],
      [-4.536,5.436,-0.55],
      [5.421,4.533,-0.55],
      [-5.335,-4.533,-0.55],
      [-3.088,5.305,-0.55],
      [-3.088,5.305,6.122],
      [-4.536,5.436,5.983],
      [5.421,4.533,8.835],
      [-3.088,5.305,8.77],
      [-5.43,-4.525,6.192],
      [-5.335,-4.533,6.201],
      [4.518,-5.428,8.811],
      [-5.335,-4.533,8.736],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [2,7,5],
      [6,5,7],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [7,2,1],
      [1,10,7],
      [10,1,4],
      [4,11,10],
      [3,8,12],
      [12,0,3],
      [11,4,0],
      [11,12,13],
      [12,11,0],
      [9,6,11],
      [11,13,9],
      [7,10,11],
      [11,6,7],
      [12,8,9],
      [9,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.532,5.431],[-5.427,-4.53]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.74,0.72],[3.93,5.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.03,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "haringvlietstraat-28-amsterdam",
  name: "Haringvlietstraat 28",
  description: "De gevel aan de waterzijde is circa 10,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000054/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
