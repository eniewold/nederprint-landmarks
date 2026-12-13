// Blankenstraat 167 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170771",
  origin: [123946.81,487090.93],
  groundHeight: 43.874,
  groundSamplePoints: [[3.87,-4.011],[2.992,-4.872],[4.748,-3.15],[4.606,-4.761]],
  groundNapM: 0.884,
  parts: [
  {
    vertices: [
      [4.681,-1.323,-0.55],
      [1.17,-4.769,-0.55],
      [-4.459,0.903,-0.55],
      [-2.388,2.949,-0.55],
      [-3.127,3.692,-0.55],
      [-1.701,5.093,-0.55],
      [-0.826,4.213,-0.55],
      [3.063,-2.911,-0.55],
      [-2.542,2.796,-0.55],
      [3.063,-2.911,16.762],
      [4.681,-1.323,13.598],
      [-3.127,3.692,13.198],
      [-2.388,2.949,13.372],
      [-1.701,5.093,13.204],
      [-0.826,4.213,13.41],
      [-4.459,0.903,13.126],
      [1.17,-4.769,13.094],
      [-0.826,4.213,13.756],
      [-2.378,2.629,13.411],
      [-2.378,2.629,16.849],
      [-2.542,2.796,13.372],
      [-2.542,2.796,16.852],
    ],
    faces: [
      [3,4,5],
      [6,0,7],
      [8,1,2],
      [3,5,6],
      [1,8,7],
      [7,3,6],
      [3,7,8],
      [10,7,0],
      [7,10,9],
      [11,4,3],
      [3,12,11],
      [4,11,5],
      [13,5,11],
      [5,13,6],
      [14,6,13],
      [16,2,1],
      [2,16,15],
      [16,1,7],
      [7,9,16],
      [17,14,18],
      [18,19,17],
      [8,20,12],
      [12,3,8],
      [2,15,8],
      [20,8,15],
      [21,20,15],
      [14,17,10],
      [0,6,14],
      [14,10,0],
      [20,21,18],
      [19,18,21],
      [13,11,12],
      [18,14,12],
      [12,20,18],
      [13,12,14],
      [19,9,10],
      [10,17,19],
      [16,9,19],
      [21,15,19],
      [16,19,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.169,-4.77],[4.681,-1.325]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.93,0.535],[5.01,7.29,0.535],[8.19,10.47,0.535],[11.37,13.65,0.535]],
    depth: 0.41,
    arch: 0,
    crown: 14.29,
    sill: true,
    ledge: 4.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-167-amsterdam",
  name: "Blankenstraat 167 (Amsterdam)",
  description: "Blankenstraat 167 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00024/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
