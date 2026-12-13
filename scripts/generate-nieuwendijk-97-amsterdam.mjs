// Nieuwendijk 97 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170956",
  origin: [121589.04,487752.24],
  groundHeight: 44.986,
  groundSamplePoints: [[-5.814,2.701],[-5.326,3.681],[-6.301,1.721],[-6.754,3.169]],
  groundNapM: 1.996,
  parts: [
  {
    vertices: [
      [5.473,-0.09,-0.55],
      [3.744,-4.102,-0.55],
      [-5.579,0.126,-0.55],
      [-3.63,4.044,-0.55],
      [3.744,-4.102,12.543],
      [5.473,-0.09,12.582],
      [-3.63,4.044,12.418],
      [-5.579,0.126,12.376],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.63,4.059],[-5.58,0.14]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.32,0.72],[4.4,6.24,0.58],[7.14,8.98,0.58],[9.88,11.71,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.35,
    sill: true,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwendijk-97-amsterdam",
  name: "Nieuwendijk 97 (Amsterdam)",
  description: "Nieuwendijk 97 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track01_Sphere_00029/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003873?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
