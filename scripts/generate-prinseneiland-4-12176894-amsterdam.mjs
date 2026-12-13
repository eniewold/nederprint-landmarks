// Prinseneiland 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176894",
  origin: [121013.26,488788.11],
  groundHeight: 44.3,
  groundSamplePoints: [[0.363,4.479],[-2.986,4.703],[3.713,4.255],[0.433,5.527]],
  groundNapM: 1.31,
  parts: [
  {
    vertices: [
      [-6.991,-2.737,-0.55],
      [-6.746,0.129,-0.55],
      [-6.425,3.582,-0.55],
      [6.971,2.687,-0.55],
      [6.56,-3.489,-0.55],
      [-6.746,0.129,3.203],
      [-6.991,-2.737,3.459],
      [6.56,-3.489,3.223],
      [-6.425,3.582,2.893],
      [6.971,2.687,2.673],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [5,1,0],
      [0,6,5],
      [7,0,4],
      [0,7,6],
      [8,2,1],
      [1,5,8],
      [2,8,9],
      [9,3,2],
      [3,9,4],
      [7,4,9],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.426,3.58],[-6.991,-2.74]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.31,0.656]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[6.972,2.684],[-6.426,3.58]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,2.08,0.551]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-4-12176894-amsterdam",
  name: "Prinseneiland 4 (Amsterdam)",
  description: "Prinseneiland 4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00656/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004579?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
