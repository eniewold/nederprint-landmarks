// Nieuwe Leliestraat 73 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168655",
  origin: [120546.49,487611.22],
  groundHeight: 43.771,
  groundSamplePoints: [[-2.269,6.218],[-1.363,6.534],[-3.174,5.903],[-2.614,7.21]],
  groundNapM: 0.781,
  parts: [
  {
    vertices: [
      [-3.633,4.304,-0.55],
      [-0.01,5.564,-0.55],
      [3.64,-4.623,-0.55],
      [0.775,-5.648,-0.55],
      [0.267,-4.235,-0.55],
      [-0.553,-4.292,-0.55],
      [-0.01,5.564,11.307],
      [-3.633,4.304,11.318],
      [-0.553,-4.292,11.342],
      [0.267,-4.235,11.341],
      [0.775,-5.648,11.345],
      [3.64,-4.623,11.336],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [9,5,4],
      [5,9,8],
      [9,4,3],
      [3,10,9],
      [11,3,2],
      [3,11,10],
      [1,6,2],
      [11,2,6],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.014,5.574],[-3.636,4.313]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.64,0.72],[3.83,5.42,0.65],[6.43,8.03,0.65],[9.04,10.63,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.27,
    sill: false,
    ledge: 3.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-73-amsterdam",
  name: "Nieuwe Leliestraat 73 (Amsterdam)",
  description: "Nieuwe Leliestraat 73 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00070/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
