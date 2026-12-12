// Groenpad 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012132762",
  origin: [115256.7,486018.6],
  groundHeight: 42.171,
  groundSamplePoints: [[1.435,-4.47],[-0.089,-4.958],[2.959,-3.982],[1.755,-5.47]],
  groundNapM: -0.819,
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.064,2.224,-0.55],
      [2.034,4.173,-0.55],
      [4.07,-2.201,-0.55],
      [-2.025,-4.154,-0.55],
      [-3.053,-0.937,-0.55],
      [3.042,1.016,-0.55],
      [-4.064,2.224,3.024],
      [-3.053,-0.937,5.263],
      [4.07,-2.201,2.978],
      [3.042,1.016,5.261],
      [2.034,4.173,3.025],
      [-2.025,-4.154,2.98],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [0,6,1],
      [10,1,6],
      [1,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,7],
      [8,3,2],
      [3,8,11],
      [6,7,9],
      [9,10,6],
      [9,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.025,-4.16],[4.071,-2.208]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.65,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.29,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "groenpad-7-amsterdam",
  name: "Groenpad 7",
  description: "De gevel aan de waterzijde is circa 6,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_08-44-18_00431/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
