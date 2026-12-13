// Plantage Lepellaan 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170829",
  origin: [122849.97,486371.68],
  groundHeight: 43.553,
  groundSamplePoints: [[-4.615,2.737],[-5.23,1.66],[-3.999,3.813],[-5.526,3.258]],
  groundNapM: 0.563,
  parts: [
  {
    vertices: [
      [2.223,-4.218,-0.55],
      [-4.676,-0.087,-0.55],
      [-2.215,4.219,-0.55],
      [4.664,0.101,-0.55],
      [-4.676,-0.087,9.623],
      [2.223,-4.218,9.82],
      [4.664,0.101,9.817],
      [-2.215,4.219,9.621],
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
    line: [[-2.212,4.22],[-4.673,-0.086]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.42,0.539],[4.5,6.28,0.539],[7.18,8.95,0.539]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.59,
    sill: true,
    ledge: 3.94,
  },
  {
    line: [[2.225,-4.218],[4.666,0.101]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.5,0.539],[4.58,6.41,0.539],[7.31,9.13,0.539]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-lepellaan-3-amsterdam",
  name: "Plantage Lepellaan 3 (Amsterdam)",
  description: "Plantage Lepellaan 3 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01710/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004538?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
