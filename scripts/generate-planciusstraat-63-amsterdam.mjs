// Planciusstraat 63 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173209",
  origin: [120785.78,488808.53],
  groundHeight: 44.415,
  groundSamplePoints: [[-7.505,1.068],[-7.013,2.205],[-7.997,-0.07],[-8.469,1.485]],
  groundNapM: 1.425,
  parts: [
  {
    vertices: [
      [-5.281,2.81,-0.55],
      [6.511,1.832,-0.55],
      [6.197,-2.724,-0.55],
      [-7.249,-1.741,-0.55],
      [6.511,1.832,15.291],
      [-5.281,2.81,15.527],
      [6.197,-2.724,15.239],
      [-7.249,-1.741,15.506],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.282,2.807],[-7.25,-1.743]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.93,0.539],[4.12,6.04,0.539],[7.05,8.97,0.539],[9.98,11.9,0.539],[12.91,14.82,0.539]],
    depth: 0.41,
    arch: 0,
    crown: 15.46,
    sill: false,
    ledge: 3.45,
  },
  {
    line: [[6.196,-2.726],[6.509,1.829]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.88,0.72],[4.07,5.94,0.65],[6.95,8.82,0.65],[9.83,11.7,0.65],[12.71,14.58,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "planciusstraat-63-amsterdam",
  name: "Planciusstraat 63 (Amsterdam)",
  description: "Planciusstraat 63 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01061/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004394?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
