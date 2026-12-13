// Valckenierstraat 30 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012241284",
  origin: [122513.06,486126.0],
  groundHeight: 43.254,
  groundSamplePoints: [[-1.355,4.118],[0.307,4.661],[-3.018,3.575],[-1.681,5.116]],
  groundNapM: 0.264,
  parts: [
  {
    vertices: [
      [4.242,-1.75,-0.55],
      [-2.371,-3.91,-0.55],
      [-4.265,1.752,-0.55],
      [2.386,3.922,-0.55],
      [-2.371,-3.91,3.152],
      [4.242,-1.75,3.276],
      [2.386,3.922,3.27],
      [-4.265,1.752,3.145],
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
    line: [[2.389,3.92],[-4.261,1.749]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.49,0.693]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.368,-3.913],[4.246,-1.754]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.49,0.691]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "valckenierstraat-30-amsterdam",
  name: "Valckenierstraat 30 (Amsterdam)",
  description: "Valckenierstraat 30 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02660/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005250?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
