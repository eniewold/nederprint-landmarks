// Bloemstraat 64 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170219",
  origin: [120512.08,487481.02],
  groundHeight: 43.976,
  groundSamplePoints: [[-2.447,6.635],[-3.761,6.151],[-1.133,7.118],[-2.809,7.62]],
  groundNapM: 0.986,
  parts: [
  {
    vertices: [
      [4.617,-4.458,-0.55],
      [-0.671,-6.299,-0.55],
      [-4.604,4.391,-0.55],
      [0.651,6.326,-0.55],
      [2.18,2.169,-0.55],
      [3.823,-2.299,-0.55],
      [-1.441,-4.205,-0.55],
      [-3.066,0.212,-0.55],
      [2.18,2.169,13.898],
      [2.18,2.169,11.466],
      [-3.066,0.212,11.415],
      [-3.066,0.212,13.829],
      [-1.441,-4.205,13.983],
      [-4.604,4.391,11.168],
      [0.651,6.326,11.22],
      [-0.671,-6.299,11.571],
      [4.617,-4.458,11.568],
      [3.823,-2.299,14.053],
    ],
    faces: [
      [6,5,1],
      [5,0,1],
      [4,2,3],
      [5,6,4],
      [2,4,7],
      [7,4,6],
      [10,11,9],
      [8,9,11],
      [10,7,6],
      [10,12,11],
      [12,10,6],
      [13,2,7],
      [7,10,13],
      [2,13,3],
      [14,3,13],
      [3,14,4],
      [9,4,14],
      [15,6,1],
      [6,15,12],
      [16,1,0],
      [1,16,15],
      [5,17,16],
      [16,0,5],
      [9,8,17],
      [5,4,9],
      [9,17,5],
      [13,10,9],
      [9,14,13],
      [17,12,15],
      [15,16,17],
      [11,12,8],
      [17,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.674,-6.29],[4.614,-4.448]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.85,0.602],[4.04,5.84,0.602],[6.85,8.66,0.602],[9.67,11.47,0.602]],
    depth: 0.41,
    arch: 0,
    crown: 12.11,
    sill: false,
    ledge: 3.37,
  },
  {
    line: [[0.647,6.335],[-4.608,4.401]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.61,0.602],[3.8,5.37,0.602],[6.38,7.95,0.602],[8.96,10.53,0.602]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-64-amsterdam",
  name: "Bloemstraat 64 (Amsterdam)",
  description: "Bloemstraat 64 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00876/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
