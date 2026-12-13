// Pand 12571523 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571523",
  origin: [121793.86,487697.11],
  groundHeight: 45.205,
  groundSamplePoints: [[-3.083,3.225],[-4.107,2.627],[-2.057,3.824],[-3.612,4.132]],
  groundNapM: 2.215,
  parts: [
  {
    vertices: [
      [3.606,-3.576,-0.55],
      [-4.451,0.866,-0.55],
      [-0.352,3.258,-0.55],
      [4.167,-2.992,-0.55],
      [-3.55,0.369,-0.55],
      [0.077,2.666,-0.55],
      [3.606,-3.576,13.076],
      [4.167,-2.992,13.076],
      [0.077,2.666,13.06],
      [-0.352,3.258,10.902],
      [-4.451,0.866,10.389],
      [-3.55,0.369,13.056],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [3,7,6],
      [6,0,3],
      [5,8,3],
      [7,3,8],
      [1,10,2],
      [9,2,10],
      [10,1,4],
      [4,11,10],
      [2,9,5],
      [8,5,9],
      [11,4,0],
      [0,6,11],
      [10,11,9],
      [8,9,11],
      [7,8,6],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.352,3.256],[-4.452,0.863]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.58,4.42,0.514],[5.17,7.69,0.514],[8.59,11.11,0.514]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12571523-amsterdam",
  name: "Pand 12571523 (Amsterdam)",
  description: "Pand 12571523 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01838/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
