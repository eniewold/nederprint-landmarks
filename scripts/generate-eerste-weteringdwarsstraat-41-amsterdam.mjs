// Eerste Weteringdwarsstraat 41 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177121",
  origin: [121036.68,486130.37],
  groundHeight: 43.857,
  groundSamplePoints: [[-1.278,-5.447],[-2.308,-5.196],[-1.527,-6.467],[-2.557,-6.216]],
  groundNapM: 0.867,
  parts: [
  {
    vertices: [
      [1.85,3.389,-0.55],
      [2.982,3.449,-0.55],
      [1.1,-4.642,-0.55],
      [-3.019,-3.638,-0.55],
      [-1.006,5.023,-0.55],
      [0.043,4.762,-0.55],
      [-0.138,3.982,-0.55],
      [-0.761,-4.188,-0.55],
      [1.108,3.659,-0.55],
      [0.043,4.762,9.714],
      [-1.006,5.023,8.241],
      [-0.138,3.982,9.716],
      [-3.019,-3.638,8.262],
      [-0.761,-4.188,11.431],
      [1.108,3.659,11.473],
      [1.1,-4.642,8.59],
      [1.85,3.389,10.309],
      [2.982,3.449,8.699],
    ],
    faces: [
      [6,3,4],
      [4,5,6],
      [7,0,2],
      [0,1,2],
      [3,6,7],
      [0,7,8],
      [8,7,6],
      [4,10,5],
      [9,5,10],
      [5,9,6],
      [11,6,9],
      [12,3,7],
      [7,13,12],
      [10,4,3],
      [3,12,10],
      [6,11,8],
      [14,8,11],
      [15,7,2],
      [7,15,13],
      [8,14,16],
      [16,0,8],
      [1,17,15],
      [15,2,1],
      [0,16,17],
      [17,1,0],
      [12,14,11],
      [11,9,10],
      [14,12,13],
      [12,11,10],
      [13,15,16],
      [16,14,13],
      [17,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.018,-3.633],[1.101,-4.638]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.31,0.72],[4.39,6.08,0.58],[6.98,8.68,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.32,
    sill: true,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-weteringdwarsstraat-41-amsterdam",
  name: "Eerste Weteringdwarsstraat 41 (Amsterdam)",
  description: "Eerste Weteringdwarsstraat 41 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track20_Sphere_00018/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002565?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
