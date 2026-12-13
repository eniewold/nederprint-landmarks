// Korte Leidsedwarsstraat 203 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172904",
  origin: [120877.05,486175.28],
  groundHeight: 43.882,
  groundSamplePoints: [[-9.474,-8.439],[-11.079,-6.61],[-7.868,-10.268],[-10.263,-9.132]],
  groundNapM: 0.892,
  parts: [
  {
    vertices: [
      [-5.26,-10.908,-0.55],
      [-8.219,-7.22,-0.55],
      [-8.52,-7.486,-0.55],
      [-11.671,-3.897,-0.55],
      [5.335,11.166,-0.55],
      [11.701,4.01,-0.55],
      [6.169,-0.921,-0.55],
      [-5.249,-11.214,-0.55],
      [-5.407,-11.033,-0.55],
      [8.516,7.591,-0.55],
      [11.701,4.01,10.54],
      [8.516,7.591,16.304],
      [6.169,-0.921,10.52],
      [-5.249,-11.214,10.38],
      [-8.219,-7.22,16.343],
      [-5.26,-10.908,10.664],
      [-5.407,-11.033,10.668],
      [-8.52,-7.486,16.344],
      [-11.671,-3.897,10.609],
      [5.335,11.166,10.56],
    ],
    faces: [
      [1,2,3],
      [6,4,9],
      [9,5,6],
      [7,8,0],
      [6,3,4],
      [0,6,7],
      [3,6,1],
      [1,6,0],
      [9,11,10],
      [10,5,9],
      [12,6,5],
      [5,10,12],
      [13,7,6],
      [6,12,13],
      [15,1,0],
      [1,15,14],
      [8,16,15],
      [15,0,8],
      [13,8,7],
      [8,13,16],
      [14,2,1],
      [2,14,17],
      [18,3,2],
      [2,17,18],
      [4,19,9],
      [11,9,19],
      [3,18,19],
      [19,4,3],
      [12,10,11],
      [15,16,13],
      [11,14,12],
      [13,12,15],
      [15,12,14],
      [14,11,19],
      [18,17,14],
      [14,19,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-11.67,-3.89],[-5.248,-11.207]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.2,0.575],[5.28,7.64,0.575],[8.54,10.89,0.575]],
    depth: 0.26,
    arch: 0.35,
    crown: 11.53,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-leidsedwarsstraat-203-amsterdam",
  name: "Korte Leidsedwarsstraat 203 (Amsterdam)",
  description: "Korte Leidsedwarsstraat 203 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01523/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004079?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
