// Bloemstraat 77 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168010",
  origin: [120477.85,487447.87],
  groundHeight: 43.427,
  groundSamplePoints: [[-2.07,5.721],[-2.943,5.416],[-1.197,6.025],[-2.415,6.712]],
  groundNapM: 0.437,
  parts: [
  {
    vertices: [
      [3.362,-3.818,-0.55],
      [-0.112,-5.087,-0.55],
      [-3.368,3.828,-0.55],
      [0.125,5.046,-0.55],
      [-0.112,-5.087,11.8],
      [3.362,-3.818,11.857],
      [0.125,5.046,11.776],
      [-3.368,3.828,11.718],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.121,5.055],[-3.371,3.837]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.74,0.72],[3.93,5.63,0.65],[6.64,8.34,0.65],[9.35,11.06,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.7,
    sill: false,
    ledge: 3.26,
  },
  {
    line: [[-0.116,-5.077],[3.358,-3.808]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.76,0.72],[3.95,5.67,0.65],[6.68,8.4,0.65],[9.41,11.13,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-77-amsterdam",
  name: "Bloemstraat 77 (Amsterdam)",
  description: "Bloemstraat 77 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00884/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
