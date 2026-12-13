// Ravenstraat 1–13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170330",
  origin: [123158.9,487113.35],
  groundHeight: 43.88,
  groundSamplePoints: [[-4.982,-5.27],[-7.898,-2.363],[-2.065,-8.177],[-5.723,-6.014]],
  groundNapM: 0.89,
  parts: [
  {
    vertices: [
      [-9.86,1.511,-0.55],
      [-1.062,10.39,-0.55],
      [3.153,6.194,-0.55],
      [2.339,5.379,-0.55],
      [9.818,-2.067,-0.55],
      [1.805,-10.117,-0.55],
      [-9.512,1.163,-0.55],
      [-0.672,10.001,-0.55],
      [-9.86,1.511,14.423],
      [-9.512,1.163,11.562],
      [-9.512,1.163,14.346],
      [-0.672,10.001,11.588],
      [-0.672,10.001,14.353],
      [1.805,-10.117,11.558],
      [9.818,-2.067,11.582],
      [2.339,5.379,11.584],
      [3.153,6.194,11.586],
      [-1.062,10.39,14.438],
    ],
    faces: [
      [7,0,1],
      [7,2,3],
      [3,4,5],
      [0,7,6],
      [6,7,3],
      [6,3,5],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [10,9,11],
      [11,12,10],
      [4,14,13],
      [13,5,4],
      [3,15,14],
      [14,4,3],
      [2,16,15],
      [15,3,2],
      [7,11,16],
      [16,2,7],
      [13,6,5],
      [6,13,9],
      [8,1,0],
      [1,8,17],
      [1,17,11],
      [11,7,1],
      [12,11,17],
      [16,11,15],
      [13,14,15],
      [9,15,11],
      [9,13,15],
      [8,10,12],
      [12,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.861,1.5],[1.804,-10.128]],
    margin: 0.44,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.7,0.638],[3.89,5.54,0.638],[6.55,8.21,0.638],[9.22,10.88,0.638]],
    depth: 0.41,
    arch: 0,
    crown: 11.52,
    sill: false,
    ledge: 3.22,
  },
  {
    line: [[9.818,-2.077],[2.339,5.369]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.7,0.611],[3.89,5.56,0.611],[6.57,8.23,0.611],[9.24,10.9,0.611]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ravenstraat-113-amsterdam",
  name: "Ravenstraat 1–13 (Amsterdam)",
  description: "Ravenstraat 1–13 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01261/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004620?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
