// Pieter Pauwstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177756",
  origin: [121615.51,485783.8],
  groundHeight: 43.481,
  groundSamplePoints: [[-7.832,0.77],[-7.682,2.297],[-7.983,-0.757],[-8.877,0.873]],
  groundNapM: 0.491,
  parts: [
  {
    vertices: [
      [6.504,-3.671,-0.55],
      [-6.789,-2.428,-0.55],
      [-6.188,3.681,-0.55],
      [6.493,2.465,-0.55],
      [-6.789,-2.428,16.864],
      [6.504,-3.671,17.233],
      [6.493,2.465,17.163],
      [-6.188,3.681,16.811],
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
    line: [[6.504,-3.659],[6.493,2.476]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.77,0.642],[4.85,7.09,0.58],[7.99,10.22,0.58],[11.12,13.36,0.58],[14.26,16.49,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 17.13,
    sill: true,
    ledge: 4.29,
  },
  {
    line: [[-6.188,3.692],[-6.79,-2.417]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.69,0.642],[4.77,6.94,0.58],[7.84,10.01,0.58],[10.91,13.08,0.58],[13.98,16.16,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pieter-pauwstraat-4-amsterdam",
  name: "Pieter Pauwstraat 4 (Amsterdam)",
  description: "Pieter Pauwstraat 4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01154/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004381?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
