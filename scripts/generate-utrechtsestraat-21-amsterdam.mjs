// Utrechtsestraat 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178961",
  origin: [121680.57,486442.77],
  groundHeight: 44.588,
  groundSamplePoints: [[-3.727,-0.925],[-3.971,0.098],[-3.482,-1.949],[-4.748,-1.169]],
  groundNapM: 1.598,
  parts: [
  {
    vertices: [
      [-2.901,1.424,-0.55],
      [1.9,2.638,-0.55],
      [2.946,-1.41,-0.55],
      [-1.925,-2.671,-0.55],
      [-0.15,2.119,-0.55],
      [0.838,-1.956,-0.55],
      [1.9,2.638,12.378],
      [-0.15,2.119,14.495],
      [2.946,-1.41,12.37],
      [-2.901,1.424,11.81],
      [-1.925,-2.671,11.852],
      [0.838,-1.956,14.551],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [4,7,6],
      [6,1,4],
      [1,6,8],
      [8,2,1],
      [0,9,4],
      [7,4,9],
      [9,0,3],
      [3,10,9],
      [8,5,2],
      [5,8,11],
      [10,3,5],
      [5,11,10],
      [6,7,8],
      [11,8,7],
      [7,9,11],
      [10,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.902,1.435],[-1.925,-2.659]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.3,0.72],[4.38,6.2,0.58],[7.1,8.92,0.58],[9.82,11.64,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.28,
    sill: true,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-21-amsterdam",
  name: "Utrechtsestraat 21 (Amsterdam)",
  description: "Utrechtsestraat 21 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_0939_Track01_Sphere_01017/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
