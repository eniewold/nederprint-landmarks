// Plantage Lepellaan 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170835",
  origin: [122852.47,486376.02],
  groundHeight: 43.596,
  groundSamplePoints: [[4.61,-2.658],[3.976,-3.78],[5.245,-1.535],[5.524,-3.174]],
  groundNapM: 0.606,
  parts: [
  {
    vertices: [
      [-2.213,4.159,-0.55],
      [4.701,0.251,-0.55],
      [2.164,-4.239,-0.55],
      [-4.715,-0.121,-0.55],
      [-2.26,4.076,-0.55],
      [4.701,0.251,9.841],
      [-2.213,4.159,9.637],
      [-2.26,4.076,9.636],
      [2.164,-4.239,9.792],
      [-4.715,-0.121,9.588],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [1,4,0],
      [0,6,1],
      [5,1,6],
      [7,0,4],
      [0,7,6],
      [1,5,8],
      [8,2,1],
      [9,4,3],
      [4,9,7],
      [9,3,2],
      [2,8,9],
      [5,6,7],
      [9,8,7],
      [5,7,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.211,4.159],[-4.712,-0.12]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.41,0.539],[4.49,6.26,0.539],[7.16,8.93,0.539]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.57,
    sill: true,
    ledge: 3.93,
  },
  {
    line: [[4.704,0.252],[-2.211,4.159]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.44,0.601],[4.52,6.31,0.58],[7.21,8.99,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.166,-4.239],[4.704,0.252]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.49,0.561],[4.57,6.39,0.561],[7.29,9.12,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-lepellaan-4-amsterdam",
  name: "Plantage Lepellaan 4 (Amsterdam)",
  description: "Plantage Lepellaan 4 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01712/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004538?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
