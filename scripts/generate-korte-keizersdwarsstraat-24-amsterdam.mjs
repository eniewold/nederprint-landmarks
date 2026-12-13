// Korte Keizersdwarsstraat 2–4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182781",
  origin: [122032.65,487188.24],
  groundHeight: 44.887,
  groundSamplePoints: [[2.191,-2.725],[0.308,-4.212],[4.073,-1.237],[2.842,-3.549]],
  groundNapM: 1.897,
  parts: [
  {
    vertices: [
      [5.119,1.308,-0.55],
      [-2.411,-4.641,-0.55],
      [-5.074,-2.264,-0.55],
      [1.578,4.829,-0.55],
      [-4.089,-3.143,-0.55],
      [3.291,3.126,-0.55],
      [-2.411,-4.641,8.689],
      [5.119,1.308,8.575],
      [3.291,3.126,12.896],
      [-4.089,-3.143,12.429],
      [-5.074,-2.264,9.817],
      [1.578,4.829,8.098],
    ],
    faces: [
      [5,4,3],
      [4,2,3],
      [1,5,0],
      [4,5,1],
      [7,1,0],
      [1,7,6],
      [5,8,7],
      [7,0,5],
      [6,4,1],
      [4,6,9],
      [10,2,4],
      [4,9,10],
      [3,11,5],
      [8,5,11],
      [11,3,2],
      [2,10,11],
      [8,9,6],
      [6,7,8],
      [9,8,11],
      [11,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.411,-4.64],[5.119,1.309]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.94,0.569],[4.13,5.96,0.569],[6.97,8.81,0.569]],
    depth: 0.41,
    arch: 0,
    crown: 9.45,
    sill: false,
    ledge: 3.46,
  },
  {
    line: [[5.119,1.309],[1.579,4.829]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.91,0.543],[4.1,5.9,0.543],[6.91,8.72,0.543]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-keizersdwarsstraat-24-amsterdam",
  name: "Korte Keizersdwarsstraat 2–4 (Amsterdam)",
  description: "Korte Keizersdwarsstraat 2–4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track06_Sphere_00015/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004073?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
