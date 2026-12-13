// Hoogte Kadijk 123 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180504",
  origin: [123044.05,486842.66],
  groundHeight: 45.114,
  groundSamplePoints: [[3.921,6.71],[2.745,7.395],[5.098,6.026],[4.449,7.618]],
  groundNapM: 2.124,
  parts: [
  {
    vertices: [
      [0.888,6.91,-0.55],
      [5.592,4.173,-0.55],
      [-0.892,-6.913,-0.55],
      [-5.603,-4.183,-0.55],
      [1.103,6.785,-0.55],
      [4.94,4.553,-0.55],
      [5.592,4.173,15.631],
      [4.94,4.553,13.075],
      [4.94,4.553,15.649],
      [-0.892,-6.913,15.956],
      [0.832,5.53,14.313],
      [0.832,5.53,15.778],
      [0.888,6.91,15.763],
      [-5.603,-4.183,16.088],
      [1.103,6.785,13.13],
      [1.103,6.785,15.757],
    ],
    faces: [
      [3,5,2],
      [5,1,2],
      [4,3,0],
      [5,3,4],
      [7,8,6],
      [1,5,7],
      [7,6,1],
      [1,6,2],
      [9,2,6],
      [10,11,8],
      [8,7,10],
      [12,0,3],
      [3,13,12],
      [9,3,2],
      [3,9,13],
      [14,15,10],
      [11,10,15],
      [0,12,14],
      [14,4,0],
      [15,14,12],
      [4,14,7],
      [7,5,4],
      [6,8,9],
      [13,9,11],
      [15,12,11],
      [8,11,9],
      [13,11,12],
      [14,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.601,-4.181],[-0.89,-6.911]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.47,0.588],[4.55,6.56,0.58],[7.46,9.47,0.58],[10.37,12.38,0.58],[13.28,15.3,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.94,
    sill: true,
    ledge: 3.99,
  },
  {
    line: [[5.595,4.175],[0.89,6.912]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.72,0.588],[4.8,6.92,0.58],[7.82,9.94,0.58],[10.84,12.96,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-123-amsterdam",
  name: "Hoogte Kadijk 123 (Amsterdam)",
  description: "Hoogte Kadijk 123 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track06_Sphere_00055/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
