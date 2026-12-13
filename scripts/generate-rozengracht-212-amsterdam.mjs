// Rozengracht 212 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174564",
  origin: [120259.38,487322.73],
  groundHeight: 43.869,
  groundSamplePoints: [[2.361,-5.91],[1.333,-6.321],[3.389,-5.499],[2.751,-6.885]],
  groundNapM: 0.879,
  parts: [
  {
    vertices: [
      [3.654,-3.189,-0.55],
      [0.99,-5.019,-0.55],
      [-0.194,-5.492,-0.55],
      [-3.921,3.83,-0.55],
      [0.192,5.476,-0.55],
      [2.731,-3.823,-0.55],
      [-0.547,5.18,-0.55],
      [-0.547,5.18,15.603],
      [-3.921,3.83,15.65],
      [-0.194,-5.492,16.174],
      [0.99,-5.019,16.157],
      [0.192,5.476,13.368],
      [2.731,-3.823,16.107],
      [3.654,-3.189,13.047],
    ],
    faces: [
      [6,0,5],
      [3,1,2],
      [5,3,6],
      [0,6,4],
      [3,5,1],
      [3,8,7],
      [7,6,3],
      [8,3,2],
      [2,9,8],
      [10,2,1],
      [2,10,9],
      [6,7,11],
      [11,4,6],
      [12,1,5],
      [1,12,10],
      [13,5,0],
      [5,13,12],
      [4,11,13],
      [13,0,4],
      [8,9,10],
      [12,7,8],
      [8,10,12],
      [7,12,13],
      [13,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.196,-5.479],[3.916,-3.835]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.48,0.72],[4.56,6.57,0.58],[7.47,9.48,0.58],[10.38,12.4,0.58],[13.3,15.31,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.95,
    sill: true,
    ledge: 4.0,
  },
  {
    line: [[0.19,5.488],[-3.922,3.844]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.38,0.72],[4.46,6.41,0.58],[7.31,9.25,0.58],[10.15,12.1,0.58],[13.0,14.94,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-212-amsterdam",
  name: "Rozengracht 212 (Amsterdam)",
  description: "Rozengracht 212 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track18_Sphere_00192/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
