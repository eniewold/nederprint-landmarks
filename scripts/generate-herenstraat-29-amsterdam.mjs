// Herenstraat 29 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177531",
  origin: [121040.66,487820.64],
  groundHeight: 44.591,
  groundSamplePoints: [[3.429,6.378],[2.599,6.816],[4.259,5.941],[3.918,7.307]],
  groundNapM: 1.601,
  parts: [
  {
    vertices: [
      [1.138,6.066,-0.55],
      [4.46,4.316,-0.55],
      [-1.147,-6.068,-0.55],
      [-4.452,-4.291,-0.55],
      [-3.115,-5.009,-0.55],
      [2.66,5.264,-0.55],
      [2.66,5.264,10.705],
      [1.138,6.066,7.719],
      [4.46,4.316,6.889],
      [-4.452,-4.291,8.145],
      [-3.115,-5.009,10.78],
      [-1.147,-6.068,6.588],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.46,4.309],[1.139,6.059]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.51,0.72],[5.59,7.8,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.44,
    sill: true,
    ledge: 5.03,
    top: {"center":1.88,"width":2.67,"peak":10.83,"eave":8.29,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.451,-4.298],[-1.147,-6.075]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.38,0.72],[5.46,7.52,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "herenstraat-29-amsterdam",
  name: "Herenstraat 29 (Amsterdam)",
  description: "Herenstraat 29 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track09_Sphere_00022/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003535?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
