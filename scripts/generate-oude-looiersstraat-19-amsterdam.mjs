// Oude Looiersstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173842",
  origin: [120566.39,486934.88],
  groundHeight: 43.678,
  groundSamplePoints: [[-3.714,6.966],[-4.635,6.483],[-2.793,7.45],[-4.202,7.896]],
  groundNapM: 0.688,
  parts: [
  {
    vertices: [
      [4.955,-4.701,-0.55],
      [1.114,-6.718,-0.55],
      [-4.929,4.793,-0.55],
      [-1.243,6.726,-0.55],
      [2.729,-0.598,-0.55],
      [-0.75,-3.167,-0.55],
      [0.977,-1.412,10.702],
      [0.977,-1.412,3.566],
      [2.729,-0.598,3.536],
      [2.729,-0.598,10.65],
      [4.955,-4.701,3.667],
      [-0.75,-3.167,3.626],
      [1.114,-6.718,3.739],
      [-4.929,4.793,10.985],
      [-0.75,-3.167,10.743],
      [-1.243,6.726,10.877],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [9,7,8],
      [7,9,6],
      [4,8,0],
      [10,0,8],
      [11,5,1],
      [1,12,11],
      [11,2,5],
      [11,14,13],
      [2,11,13],
      [2,13,15],
      [15,3,2],
      [10,1,0],
      [1,10,12],
      [3,15,8],
      [8,4,3],
      [9,8,15],
      [7,6,11],
      [14,11,6],
      [15,13,6],
      [6,9,15],
      [14,6,13],
      [10,8,7],
      [11,12,7],
      [10,7,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.244,6.738],[-4.929,4.804]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.95,0.72],[5.03,7.17,0.58],[8.07,10.21,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.85,
    sill: true,
    ledge: 4.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-looiersstraat-19-amsterdam",
  name: "Oude Looiersstraat 19 (Amsterdam)",
  description: "Oude Looiersstraat 19 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track22_Sphere_00015/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004763?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
