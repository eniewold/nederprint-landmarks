// Majanggracht 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012075764",
  origin: [123853.6,487951.89],
  groundHeight: 43.738,
  groundSamplePoints: [[6.717,-1.921],[7.047,-0.779],[6.388,-3.063],[7.726,-2.212]],
  groundNapM: 0.748,
  parts: [
  {
    vertices: [
      [-5.833,-0.039,-0.55],
      [-3.689,2.985,-0.55],
      [-4.863,3.29,-0.55],
      [-4.698,3.855,-0.55],
      [5.814,0.801,-0.55],
      [5.747,0.537,-0.55],
      [6.008,0.469,-0.55],
      [4.762,-3.846,-0.55],
      [-6.059,-0.815,-0.55],
      [-6.059,-0.815,12.673],
      [4.762,-3.846,12.669],
      [-3.689,2.985,12.64],
      [-5.833,-0.039,12.667],
      [6.008,0.469,12.635],
      [5.747,0.537,12.636],
      [-4.698,3.855,12.637],
      [-4.863,3.29,12.641],
      [5.814,0.801,12.634],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,6,7],
      [7,8,0],
      [4,1,3],
      [1,7,0],
      [7,1,5],
      [10,8,7],
      [8,10,9],
      [11,1,0],
      [0,12,11],
      [6,13,7],
      [10,7,13],
      [5,14,13],
      [13,6,5],
      [15,3,2],
      [2,16,15],
      [11,2,1],
      [2,11,16],
      [3,15,17],
      [17,4,3],
      [12,0,8],
      [8,9,12],
      [4,17,5],
      [14,5,17],
      [10,13,14],
      [12,9,10],
      [15,16,11],
      [14,17,11],
      [12,10,11],
      [15,11,17],
      [14,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.761,-3.831],[6.08,0.738]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.97,0.72],[4.16,6.09,0.65],[7.1,9.02,0.65],[10.03,11.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.6,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "majanggracht-4-amsterdam",
  name: "Majanggracht 4",
  description: "De gevel aan de waterzijde is circa 4,76 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02657/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
