// Marnixstraat 101–103 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168634",
  origin: [120552.99,488294.63],
  groundHeight: 42.985,
  groundSamplePoints: [[7.335,-2.907],[6.784,-4.302],[7.885,-1.512],[8.311,-3.292]],
  groundNapM: -0.005,
  parts: [
  {
    vertices: [
      [4.977,-5.201,-0.55],
      [-7.179,-0.375,-0.55],
      [-4.976,5.207,-0.55],
      [7.18,0.379,-0.55],
      [5.723,0.958,-0.55],
      [3.534,-4.628,-0.55],
      [7.18,0.379,14.632],
      [5.723,0.958,16.927],
      [-7.179,-0.375,16.817],
      [3.534,-4.628,16.965],
      [4.977,-5.201,14.69],
      [-4.976,5.207,16.779],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [8,9,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.978,-5.202],[7.18,0.379]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.33,0.72],[4.41,6.32,0.58],[7.22,9.13,0.58],[10.03,11.93,0.58],[12.83,14.74,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.38,
    sill: true,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-101103-amsterdam",
  name: "Marnixstraat 101–103",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02625/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
