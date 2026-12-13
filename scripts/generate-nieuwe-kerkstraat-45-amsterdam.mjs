// Nieuwe Kerkstraat 45 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012186194",
  origin: [122147.27,486362.76],
  groundHeight: 44.897,
  groundSamplePoints: [[-2.455,8.265],[-3.603,7.925],[-1.306,8.606],[-2.753,9.272]],
  groundNapM: 1.907,
  parts: [
  {
    vertices: [
      [-4.371,6.292,-0.55],
      [0.223,7.654,-0.55],
      [4.32,-6.092,-0.55],
      [3.812,-6.247,-0.55],
      [3.876,-6.458,-0.55],
      [-0.21,-7.672,-0.55],
      [-0.722,-5.952,-0.55],
      [3.704,-4.024,-0.55],
      [-4.371,6.292,15.138],
      [-0.722,-5.952,12.124],
      [-0.722,-5.952,15.273],
      [3.704,-4.024,12.307],
      [3.704,-4.024,15.274],
      [-0.21,-7.672,12.285],
      [3.876,-6.458,12.494],
      [3.812,-6.247,12.474],
      [0.223,7.654,15.146],
      [4.32,-6.092,12.5],
    ],
    faces: [
      [7,0,1],
      [3,7,2],
      [3,4,5],
      [0,7,6],
      [6,7,3],
      [6,3,5],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [10,9,11],
      [11,12,10],
      [13,5,4],
      [4,14,13],
      [3,15,4],
      [14,4,15],
      [9,6,5],
      [5,13,9],
      [0,8,1],
      [16,1,8],
      [15,3,2],
      [2,17,15],
      [7,11,2],
      [17,2,11],
      [1,16,11],
      [11,7,1],
      [12,11,16],
      [13,14,15],
      [11,9,15],
      [15,17,11],
      [13,15,9],
      [8,10,12],
      [12,16,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.206,-7.674],[3.879,-6.461]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,4.16,0.72],[4.79,7.56,0.65],[8.57,11.35,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.27,
    sill: false,
    ledge: 4.4,
  },
  {
    line: [[0.226,7.652],[-4.368,6.29]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.86,0.519],[4.05,5.89,0.519],[6.9,8.75,0.519],[9.76,11.61,0.519],[12.62,14.47,0.519]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-kerkstraat-45-amsterdam",
  name: "Nieuwe Kerkstraat 45 (Amsterdam)",
  description: "Nieuwe Kerkstraat 45 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02553/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003911?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
