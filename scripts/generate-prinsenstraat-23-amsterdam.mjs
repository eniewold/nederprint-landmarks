// Prinsenstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176610",
  origin: [120911.63,487893.33],
  groundHeight: 44.29,
  groundSamplePoints: [[3.785,6.622],[2.766,7.178],[4.804,6.065],[4.288,7.543]],
  groundNapM: 1.3,
  parts: [
  {
    vertices: [
      [1.101,6.562,-0.55],
      [5.201,4.38,-0.55],
      [-0.943,-6.519,-0.55],
      [-5.252,-4.167,-0.55],
      [4.466,3.075,-0.55],
      [0.478,5.51,-0.55],
      [4.466,3.075,14.278],
      [4.466,3.075,14.238],
      [5.201,4.38,12.045],
      [4.002,3.387,14.216],
      [-0.943,-6.519,14.422],
      [1.101,6.562,12.233],
      [-5.252,-4.167,14.233],
      [0.478,5.51,14.055],
    ],
    faces: [
      [5,4,2],
      [2,3,5],
      [4,0,1],
      [0,4,5],
      [1,8,4],
      [7,4,8],
      [6,7,8],
      [7,6,9],
      [4,7,2],
      [10,2,7],
      [0,11,8],
      [8,1,0],
      [12,3,2],
      [2,10,12],
      [11,0,5],
      [5,13,11],
      [13,5,3],
      [3,12,13],
      [8,11,9],
      [9,6,8],
      [13,9,11],
      [10,7,9],
      [13,12,9],
      [10,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.176,4.324],[1.1,6.55]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.05,0.72],[4.24,6.24,0.65],[7.25,9.26,0.65],[10.27,12.27,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.91,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsenstraat-23-amsterdam",
  name: "Prinsenstraat 23 (Amsterdam)",
  description: "Prinsenstraat 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track37_Sphere_00018/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004582?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
