// Nieuwe Looiersstraat 64 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179825",
  origin: [121305.11,485977.74],
  groundHeight: 43.92,
  groundSamplePoints: [[1.12,5.962],[-0.001,6.17],[2.241,5.754],[1.312,6.994]],
  groundNapM: 0.93,
  parts: [
  {
    vertices: [
      [-1.368,5.064,-0.55],
      [3.117,4.231,-0.55],
      [1.376,-5.046,-0.55],
      [-3.107,-4.205,-0.55],
      [-0.656,-4.664,-0.55],
      [-2.319,0.0,-0.55],
      [-0.309,4.868,-0.55],
      [1.085,4.609,-0.55],
      [-1.368,5.064,11.152],
      [-2.319,0.0,9.589],
      [-2.319,0.0,11.442],
      [-1.037,-0.09,11.524],
      [1.085,4.609,13.376],
      [-0.309,4.868,11.227],
      [3.117,4.231,10.258],
      [1.376,-5.046,10.245],
      [-3.107,-4.205,9.584],
      [-0.656,-4.664,13.364],
    ],
    faces: [
      [4,3,5],
      [5,0,6],
      [5,1,2],
      [5,2,4],
      [7,5,6],
      [1,5,7],
      [9,0,5],
      [9,10,8],
      [0,9,8],
      [10,9,11],
      [6,13,7],
      [12,7,13],
      [7,12,14],
      [14,1,7],
      [1,14,15],
      [15,2,1],
      [16,5,3],
      [5,16,9],
      [16,3,4],
      [4,17,16],
      [0,8,6],
      [13,6,8],
      [15,4,2],
      [4,15,17],
      [8,10,11],
      [11,13,8],
      [15,14,17],
      [12,17,14],
      [11,12,13],
      [11,9,16],
      [12,11,17],
      [11,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.116,4.218],[-1.369,5.051]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.08,0.72],[5.16,7.4,0.58],[8.3,10.54,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.18,
    sill: true,
    ledge: 4.6,
  },
  {
    line: [[-3.108,-4.218],[1.376,-5.059]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.01,0.72],[5.09,7.26,0.58],[8.16,10.34,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-looiersstraat-64-amsterdam",
  name: "Nieuwe Looiersstraat 64 (Amsterdam)",
  description: "Nieuwe Looiersstraat 64 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00880/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003914?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
