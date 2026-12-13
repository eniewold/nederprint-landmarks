// Tweede Weteringdwarsstraat 65 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175974",
  origin: [121159.14,486060.95],
  groundHeight: 43.903,
  groundSamplePoints: [[-1.498,-7.509],[-0.488,-7.706],[-2.508,-7.311],[-1.7,-8.539]],
  groundNapM: 0.913,
  parts: [
  {
    vertices: [
      [-3.259,-5.776,-0.55],
      [-0.328,7.667,-0.55],
      [1.754,7.212,-0.55],
      [1.208,4.715,-0.55],
      [3.147,4.292,-0.55],
      [0.782,-6.565,-0.55],
      [-0.94,4.86,-0.55],
      [2.734,4.381,-0.55],
      [1.208,4.715,11.006],
      [1.754,7.212,10.962],
      [-0.328,7.667,11.028],
      [-0.94,4.86,11.078],
      [3.147,4.292,13.262],
      [2.734,4.381,10.958],
      [2.734,4.381,13.267],
      [2.719,4.296,10.959],
      [2.719,4.296,13.269],
      [0.782,-6.565,13.508],
      [-0.94,4.86,13.323],
      [-3.259,-5.776,13.563],
    ],
    faces: [
      [3,1,2],
      [7,4,5],
      [3,0,6],
      [1,3,6],
      [3,7,5],
      [0,3,5],
      [2,9,3],
      [8,3,9],
      [10,1,6],
      [6,11,10],
      [1,10,9],
      [9,2,1],
      [13,14,12],
      [4,7,13],
      [13,12,4],
      [14,13,15],
      [15,16,14],
      [3,8,13],
      [13,7,3],
      [4,12,5],
      [17,5,12],
      [11,18,16],
      [16,15,11],
      [11,6,0],
      [11,19,18],
      [19,11,0],
      [17,0,5],
      [0,17,19],
      [9,10,8],
      [15,13,8],
      [11,8,10],
      [11,15,8],
      [16,18,17],
      [12,14,16],
      [19,17,18],
      [12,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.259,-5.789],[0.781,-6.579]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.96,0.72],[5.04,7.13,0.58],[8.03,10.12,0.58],[10.46,12.55,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.47,
    sill: true,
    ledge: 4.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-weteringdwarsstraat-65-amsterdam",
  name: "Tweede Weteringdwarsstraat 65 (Amsterdam)",
  description: "Tweede Weteringdwarsstraat 65 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00506/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002601?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
