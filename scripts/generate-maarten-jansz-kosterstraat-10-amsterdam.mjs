// Maarten Jansz. Kosterstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182388",
  origin: [121929.38,485961.17],
  groundHeight: 43.341,
  groundSamplePoints: [[1.092,-3.601],[2.163,-3.261],[1.41,-4.601],[0.339,-4.941]],
  groundNapM: 0.351,
  parts: [
  {
    vertices: [
      [-2.775,1.685,-0.55],
      [1.402,2.984,-0.55],
      [2.825,-1.632,-0.55],
      [-1.459,-2.992,-0.55],
      [-2.365,0.227,-0.55],
      [1.844,1.55,-0.55],
      [2.167,0.503,-0.55],
      [-2.052,-0.886,-0.55],
      [-2.775,1.685,8.836],
      [-2.365,0.227,8.828],
      [1.402,2.984,9.059],
      [1.844,1.55,9.053],
      [2.167,0.503,10.652],
      [-1.459,-2.992,7.148],
      [2.825,-1.632,7.216],
      [-2.052,-0.886,10.513],
    ],
    faces: [
      [5,0,1],
      [7,6,2],
      [2,3,7],
      [0,5,4],
      [4,6,7],
      [6,4,5],
      [9,0,4],
      [0,9,8],
      [0,8,1],
      [10,1,8],
      [1,10,11],
      [11,5,1],
      [5,11,6],
      [12,6,11],
      [13,3,2],
      [2,14,13],
      [13,7,3],
      [7,13,15],
      [9,4,7],
      [7,15,9],
      [6,12,14],
      [14,2,6],
      [8,9,11],
      [11,10,8],
      [11,9,15],
      [15,12,11],
      [13,12,15],
      [12,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.458,-2.994],[2.825,-1.634]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.26,0.72],[5.34,7.29,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.93,
    sill: true,
    ledge: 4.78,
  },
  {
    line: [[1.403,2.983],[-2.775,1.683]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.72,0.72],[5.8,8.2,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "maarten-jansz-kosterstraat-10-amsterdam",
  name: "Maarten Jansz. Kosterstraat 10 (Amsterdam)",
  description: "Maarten Jansz. Kosterstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00120/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004233?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
