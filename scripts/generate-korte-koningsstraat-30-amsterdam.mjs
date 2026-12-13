// Korte Koningsstraat 30 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171405",
  origin: [122052.16,487172.32],
  groundHeight: 44.708,
  groundSamplePoints: [[2.831,2.939],[4.389,1.447],[1.272,4.432],[3.557,3.697]],
  groundNapM: 1.718,
  parts: [
  {
    vertices: [
      [-5.018,1.005,-0.55],
      [-1.192,4.978,-0.55],
      [1.628,2.32,-0.55],
      [1.594,2.282,-0.55],
      [5.014,-1.022,-0.55],
      [1.2,-4.982,-0.55],
      [1.2,-4.982,12.171],
      [5.014,-1.022,12.139],
      [1.594,2.282,12.126],
      [1.628,2.32,12.125],
      [-1.192,4.978,12.115],
      [-5.018,1.005,12.147],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [4,7,5],
      [6,5,7],
      [3,8,4],
      [7,4,8],
      [2,9,3],
      [8,3,9],
      [1,10,2],
      [9,2,10],
      [11,0,5],
      [5,6,11],
      [10,1,0],
      [0,11,10],
      [8,9,10],
      [6,7,8],
      [10,11,8],
      [6,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.014,-1.021],[-1.22,4.949]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.52,0.636],[4.17,5.95,0.58],[6.71,8.49,0.58],[9.95,11.72,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.08,
    sill: true,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-koningsstraat-30-amsterdam",
  name: "Korte Koningsstraat 30 (Amsterdam)",
  description: "Korte Koningsstraat 30 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01181/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004077?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
