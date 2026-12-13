// Sloterdijkstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173217",
  origin: [120784.1,488779.04],
  groundHeight: 44.45,
  groundSamplePoints: [[-0.562,-7.077],[-1.58,-7.004],[0.455,-7.149],[-0.637,-8.124]],
  groundNapM: 1.46,
  parts: [
  {
    vertices: [
      [-1.622,5.827,-0.55],
      [2.527,5.585,-0.55],
      [1.569,-5.872,-0.55],
      [-2.501,-5.583,-0.55],
      [0.596,5.698,-0.55],
      [-0.407,-5.732,-0.55],
      [-0.407,-5.732,11.105],
      [1.569,-5.872,8.095],
      [-1.622,5.827,7.87],
      [-2.501,-5.583,8.074],
      [2.527,5.585,8.138],
      [0.596,5.698,11.077],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [7,5,2],
      [5,7,6],
      [8,0,3],
      [3,9,8],
      [9,3,5],
      [5,6,9],
      [1,10,7],
      [7,2,1],
      [4,11,10],
      [10,1,4],
      [0,8,4],
      [11,4,8],
      [6,7,10],
      [10,11,6],
      [11,8,9],
      [9,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.501,-5.585],[1.568,-5.875]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.02,0.72],[4.21,5.85,0.65],[6.86,8.5,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.86,
    sill: false,
    ledge: 3.26,
    top: {"center":2.04,"width":3.0,"peak":12.49,"eave":8.71,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "sloterdijkstraat-6-amsterdam",
  name: "Sloterdijkstraat 6 (Amsterdam)",
  description: "Sloterdijkstraat 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00985/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004954?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
