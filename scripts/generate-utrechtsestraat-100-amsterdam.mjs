// Utrechtsestraat 100 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178779",
  origin: [121725.55,486161.03],
  groundHeight: 44.666,
  groundSamplePoints: [[6.684,1.816],[6.906,0.901],[6.463,2.731],[7.705,2.063]],
  groundNapM: 1.676,
  parts: [
  {
    vertices: [
      [-5.807,0.423,-0.55],
      [4.929,3.328,-0.55],
      [5.816,-0.331,-0.55],
      [-4.773,-3.378,-0.55],
      [-5.458,-0.862,-0.55],
      [-3.144,1.144,-0.55],
      [-5.807,0.423,10.792],
      [-5.458,-0.862,13.47],
      [-3.144,1.144,9.2],
      [4.929,3.328,13.707],
      [-3.144,1.144,13.569],
      [5.816,-0.331,13.555],
      [-4.773,-3.378,13.366],
      [-2.61,-0.668,12.975],
      [-2.61,-0.668,13.494],
      [-3.642,-0.893,13.479],
    ],
    faces: [
      [4,0,5],
      [5,1,2],
      [5,3,4],
      [3,5,2],
      [6,0,4],
      [4,7,6],
      [0,6,8],
      [8,5,0],
      [8,10,9],
      [1,5,8],
      [8,9,1],
      [1,9,11],
      [11,2,1],
      [12,4,3],
      [4,12,7],
      [12,3,2],
      [2,11,12],
      [10,8,13],
      [13,14,10],
      [13,15,14],
      [6,7,15],
      [13,8,6],
      [6,15,13],
      [9,10,14],
      [12,11,14],
      [15,7,12],
      [9,14,11],
      [14,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.815,-0.331],[4.929,3.328]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.2,0.72],[4.39,6.56,0.65],[7.57,9.73,0.65],[10.74,12.91,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.55,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-100-amsterdam",
  name: "Utrechtsestraat 100 (Amsterdam)",
  description: "Utrechtsestraat 100 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01473/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
