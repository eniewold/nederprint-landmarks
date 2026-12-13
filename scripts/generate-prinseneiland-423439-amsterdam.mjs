// Prinseneiland 423–439 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176892",
  origin: [120980.25,488686.73],
  groundHeight: 44.559,
  groundSamplePoints: [[9.068,-0.766],[9.231,1.503],[8.904,-3.035],[10.115,-0.841]],
  groundNapM: 1.569,
  parts: [
  {
    vertices: [
      [7.394,-5.204,-0.55],
      [-8.061,-3.939,-0.55],
      [-7.251,5.302,-0.55],
      [8.049,3.873,-0.55],
      [-8.061,-3.939,14.964],
      [7.394,-5.204,14.965],
      [8.049,3.873,14.972],
      [-7.251,5.302,14.972],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.393,-5.207],[8.049,3.87]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.82,0.657],[4.01,5.82,0.65],[6.83,8.64,0.65],[9.65,11.46,0.65],[12.47,14.29,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.93,
    sill: false,
    ledge: 3.34,
  },
  {
    line: [[-7.251,5.299],[-8.061,-3.941]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.82,0.664],[4.01,5.82,0.65],[6.83,8.64,0.65],[9.65,11.46,0.65],[12.47,14.29,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-423439-amsterdam",
  name: "Prinseneiland 423–439 (Amsterdam)",
  description: "Prinseneiland 423–439 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00188/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004579?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
