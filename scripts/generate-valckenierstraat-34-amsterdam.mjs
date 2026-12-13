// Valckenierstraat 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181092",
  origin: [122526.05,486130.28],
  groundHeight: 43.242,
  groundSamplePoints: [[-1.335,4.089],[0.278,4.616],[-2.948,3.562],[-1.661,5.087]],
  groundNapM: 0.252,
  parts: [
  {
    vertices: [
      [4.14,-1.743,-0.55],
      [-2.313,-3.851,-0.55],
      [-4.145,1.754,-0.55],
      [2.306,3.863,-0.55],
      [-2.313,-3.851,3.213],
      [4.14,-1.743,3.175],
      [2.306,3.863,3.197],
      [-4.145,1.754,3.235],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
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
    line: [[2.31,3.86],[-4.142,1.752]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.52,0.523]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.309,-3.855],[4.144,-1.746]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.5,0.523]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "valckenierstraat-34-amsterdam",
  name: "Valckenierstraat 34 (Amsterdam)",
  description: "Valckenierstraat 34 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02658/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005250?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
