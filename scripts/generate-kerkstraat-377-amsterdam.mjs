// Kerkstraat 377 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178702",
  origin: [121692.83,486225.51],
  groundHeight: 44.699,
  groundSamplePoints: [[1.902,-6.562],[3.176,-6.186],[0.628,-6.937],[2.198,-7.569]],
  groundNapM: 1.709,
  parts: [
  {
    vertices: [
      [4.07,-4.516,-0.55],
      [-1.027,-6.016,-0.55],
      [-4.186,4.469,-0.55],
      [1.212,5.915,-0.55],
      [3.79,-3.496,-0.55],
      [0.273,-5.634,-0.55],
      [1.212,5.915,14.787],
      [-4.186,4.469,14.388],
      [3.79,-3.496,14.685],
      [-1.027,-6.016,14.294],
      [0.273,-5.634,14.39],
      [0.273,-5.634,12.295],
      [0.254,-5.574,12.445],
      [0.254,-5.574,14.391],
      [4.07,-4.516,12.28],
      [3.598,-3.609,14.669],
      [3.79,-3.496,14.797],
    ],
    faces: [
      [2,3,4],
      [4,0,5],
      [5,1,2],
      [2,4,5],
      [2,7,3],
      [6,3,7],
      [3,6,8],
      [8,4,3],
      [9,2,1],
      [2,9,7],
      [12,13,10],
      [10,11,12],
      [14,5,0],
      [5,14,11],
      [13,12,15],
      [8,15,16],
      [8,16,14],
      [0,4,14],
      [8,14,4],
      [11,1,5],
      [11,10,9],
      [1,11,9],
      [14,16,15],
      [14,12,11],
      [12,14,15],
      [6,7,15],
      [15,8,6],
      [9,10,13],
      [15,7,13],
      [9,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.028,-6.017],[4.069,-4.516]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.78,3.44,0.576],[4.2,6.36,0.576],[7.27,9.42,0.576],[10.43,12.59,0.576]],
    depth: 0.41,
    arch: 0,
    crown: 13.51,
    sill: false,
    ledge: 3.71,
  },
  {
    line: [[1.211,5.914],[-4.187,4.469]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.72,0.601],[3.91,5.62,0.601],[6.63,8.34,0.601],[9.35,11.06,0.601],[12.07,13.78,0.601]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-377-amsterdam",
  name: "Kerkstraat 377 (Amsterdam)",
  description: "Kerkstraat 377 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02295/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
