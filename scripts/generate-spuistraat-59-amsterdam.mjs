// Spuistraat 59 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175118",
  origin: [121293.34,487662.06],
  groundHeight: 43.924,
  groundSamplePoints: [[-3.219,2.51],[-4.134,1.518],[-2.304,3.503],[-3.991,3.222]],
  groundNapM: 0.934,
  parts: [
  {
    vertices: [
      [-3.978,-0.347,-0.55],
      [-0.478,3.515,-0.55],
      [-0.394,3.565,-0.55],
      [3.868,0.611,-0.55],
      [0.712,-3.713,-0.55],
      [-4.055,-0.405,-0.55],
      [2.392,-1.41,-0.55],
      [-2.191,1.625,-0.55],
      [0.712,-3.713,13.65],
      [2.392,-1.41,14.678],
      [-0.394,3.565,13.8],
      [-0.478,3.515,13.824],
      [-3.978,-0.347,13.57],
      [-4.055,-0.405,13.536],
      [3.868,0.611,13.973],
      [-2.191,1.625,14.527],
    ],
    faces: [
      [0,4,5],
      [2,6,1],
      [6,2,3],
      [7,4,0],
      [1,6,7],
      [4,7,6],
      [6,9,8],
      [8,4,6],
      [1,11,10],
      [10,2,1],
      [5,13,0],
      [12,0,13],
      [13,5,4],
      [4,8,13],
      [2,10,3],
      [14,3,10],
      [12,7,0],
      [7,12,15],
      [11,1,7],
      [7,15,11],
      [3,14,6],
      [9,6,14],
      [8,9,15],
      [12,13,8],
      [8,15,12],
      [11,15,9],
      [14,10,9],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.396,3.58],[-4.056,-0.39]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.58,3.86,0.584],[4.69,6.87,0.58],[7.69,9.87,0.58],[10.77,12.95,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.87,
    sill: true,
    ledge: 4.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-59-amsterdam",
  name: "Spuistraat 59 (Amsterdam)",
  description: "Spuistraat 59 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00251/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
