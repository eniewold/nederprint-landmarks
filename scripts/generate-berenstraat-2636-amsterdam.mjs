// Berenstraat 26–36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174875",
  origin: [120683.8,487075.91],
  groundHeight: 44.093,
  groundSamplePoints: [[-0.435,-6.246],[1.414,-6.374],[-2.284,-6.118],[-0.507,-7.294]],
  groundNapM: 1.103,
  parts: [
  {
    vertices: [
      [-3.285,5.167,-0.55],
      [3.965,4.719,-0.55],
      [3.357,-5.139,-0.55],
      [-3.573,-4.661,-0.55],
      [-3.568,-4.54,-0.55],
      [-4.03,-4.513,-0.55],
      [3.438,-3.835,-0.55],
      [-3.937,-3.311,-0.55],
      [-3.937,-3.311,13.212],
      [-4.03,-4.513,10.999],
      [-3.285,5.167,13.303],
      [-3.573,-4.661,10.787],
      [3.357,-5.139,10.798],
      [3.965,4.719,13.289],
      [-3.568,-4.54,11.008],
      [3.438,-3.835,13.197],
    ],
    faces: [
      [4,2,3],
      [4,5,7],
      [6,0,1],
      [2,4,6],
      [0,6,7],
      [7,6,4],
      [9,7,5],
      [7,9,8],
      [8,0,7],
      [0,8,10],
      [11,3,2],
      [2,12,11],
      [0,10,13],
      [13,1,0],
      [9,5,4],
      [4,14,9],
      [11,4,3],
      [4,11,14],
      [6,15,12],
      [12,2,6],
      [1,13,15],
      [15,6,1],
      [14,15,8],
      [8,9,14],
      [14,11,12],
      [15,14,12],
      [10,8,15],
      [15,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.04,-4.644],[3.356,-5.155]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.74,0.568],[3.93,5.63,0.568],[6.64,8.34,0.568],[9.35,11.05,0.568]],
    depth: 0.41,
    arch: 0,
    crown: 11.69,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "berenstraat-2636-amsterdam",
  name: "Berenstraat 26–36 (Amsterdam)",
  description: "Berenstraat 26–36 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250109_1300_Track06_Sphere_00066/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002516?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
