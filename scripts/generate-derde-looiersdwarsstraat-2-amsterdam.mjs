// Derde Looiersdwarsstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174150",
  origin: [120391.76,486882.15],
  groundHeight: 43.865,
  groundSamplePoints: [[6.629,3.27],[5.759,5.112],[7.498,1.427],[7.579,3.718]],
  groundNapM: 0.875,
  parts: [
  {
    vertices: [
      [-7.147,1.181,-0.55],
      [3.67,6.375,-0.55],
      [7.148,-0.996,-0.55],
      [-3.519,-6.509,-0.55],
      [6.227,0.954,-0.55],
      [2.273,5.704,-0.55],
      [2.273,5.704,13.751],
      [-7.147,1.181,13.99],
      [3.67,6.375,11.088],
      [2.273,5.704,14.255],
      [4.91,0.31,13.786],
      [4.91,0.31,14.35],
      [6.227,0.954,11.352],
      [-3.519,-6.509,14.041],
      [7.148,-0.996,13.765],
      [6.227,0.954,13.752],
      [5.161,0.433,13.779],
    ],
    faces: [
      [4,2,3],
      [3,0,5],
      [5,1,4],
      [4,3,5],
      [0,7,6],
      [6,5,0],
      [6,9,8],
      [1,5,8],
      [6,8,5],
      [9,6,10],
      [10,11,9],
      [1,8,4],
      [12,4,8],
      [7,0,3],
      [3,13,7],
      [14,3,2],
      [3,14,13],
      [12,16,15],
      [11,10,16],
      [12,15,14],
      [2,4,12],
      [12,14,2],
      [8,9,12],
      [16,12,9],
      [11,16,9],
      [7,13,10],
      [10,6,7],
      [15,16,14],
      [14,10,13],
      [10,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.147,-0.992],[3.669,6.379]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.27,0.612],[4.35,6.15,0.58],[7.05,8.85,0.58],[9.75,11.55,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.19,
    sill: true,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "derde-looiersdwarsstraat-2-amsterdam",
  name: "Derde Looiersdwarsstraat 2 (Amsterdam)",
  description: "Derde Looiersdwarsstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00195/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002610?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
