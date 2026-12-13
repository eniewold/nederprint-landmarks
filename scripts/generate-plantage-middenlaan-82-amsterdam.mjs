// Plantage Middenlaan 82 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181745",
  origin: [123014.8,486360.68],
  groundHeight: 43.702,
  groundSamplePoints: [[3.546,6.098],[2.127,6.917],[4.965,5.278],[4.071,7.007]],
  groundNapM: 0.712,
  parts: [
  {
    vertices: [
      [0.03,6.568,-0.55],
      [5.706,3.288,-0.55],
      [-0.044,-6.577,-0.55],
      [-5.708,-3.276,-0.55],
      [-2.39,-5.209,-0.55],
      [3.386,4.629,-0.55],
      [3.386,4.629,19.782],
      [0.03,6.568,18.228],
      [5.706,3.288,18.67],
      [-5.708,-3.276,18.324],
      [-2.39,-5.209,19.863],
      [-0.044,-6.577,18.736],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,2],
      [11,2,8],
      [11,4,2],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,6],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.709,3.289],[0.033,6.568]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.39,0.669],[4.47,6.46,0.58],[7.36,9.34,0.58],[10.24,12.23,0.58],[13.13,15.12,0.58],[16.02,18.01,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 18.65,
    sill: true,
    ledge: 3.91,
  },
  {
    line: [[-5.705,-3.275],[-0.042,-6.576]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.41,0.669],[4.49,6.49,0.58],[7.39,9.39,0.58],[10.29,12.29,0.58],[13.19,15.19,0.58],[16.09,18.09,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-middenlaan-82-amsterdam",
  name: "Plantage Middenlaan 82 (Amsterdam)",
  description: "Plantage Middenlaan 82 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01320/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
