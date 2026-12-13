// Boomstraat 25–27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172664",
  origin: [120815.19,488041.45],
  groundHeight: 43.605,
  groundSamplePoints: [[-1.972,6.829],[-4.727,6.033],[0.783,7.624],[-2.263,7.837]],
  groundNapM: 0.615,
  parts: [
  {
    vertices: [
      [-7.107,3.951,-0.55],
      [3.913,7.135,-0.55],
      [7.107,-3.913,-0.55],
      [-3.904,-7.123,-0.55],
      [-2.878,5.173,-0.55],
      [4.26,5.935,-0.55],
      [3.913,7.135,8.447],
      [-2.878,5.173,8.562],
      [-1.717,4.293,11.142],
      [-1.717,4.293,8.569],
      [-2.878,5.173,11.146],
      [-3.904,-7.123,11.124],
      [7.107,-3.913,11.103],
      [4.26,5.935,11.13],
      [4.26,5.935,8.47],
      [-7.107,3.951,11.154],
    ],
    faces: [
      [4,1,5],
      [4,2,3],
      [3,0,4],
      [2,4,5],
      [4,7,6],
      [6,1,4],
      [7,10,9],
      [8,9,10],
      [12,3,2],
      [3,12,11],
      [9,8,13],
      [13,14,9],
      [1,6,5],
      [14,5,6],
      [11,0,3],
      [0,11,15],
      [0,15,7],
      [7,4,0],
      [10,7,15],
      [14,13,12],
      [2,5,14],
      [14,12,2],
      [7,9,6],
      [14,6,9],
      [15,11,8],
      [8,10,15],
      [12,13,8],
      [12,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.913,7.123],[-7.107,3.94]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.6,0.645],[3.79,5.3,0.645],[6.31,7.81,0.645]],
    depth: 0.41,
    arch: 0,
    crown: 8.45,
    sill: false,
    ledge: 3.12,
  },
  {
    line: [[-3.905,-7.135],[7.107,-3.924]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.58,0.645],[3.77,5.32,0.645],[6.33,7.87,0.645],[8.88,10.43,0.645]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "boomstraat-2527-amsterdam",
  name: "Boomstraat 25–27 (Amsterdam)",
  description: "Boomstraat 25–27 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00484/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002982?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
