// Spui 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175734",
  origin: [121156.35,486901.46],
  groundHeight: 44.244,
  groundSamplePoints: [[-3.188,-0.534],[-3.035,-1.466],[-3.341,0.398],[-4.224,-0.704]],
  groundNapM: 1.254,
  parts: [
  {
    vertices: [
      [-2.164,1.537,-0.55],
      [1.547,2.179,-0.55],
      [2.156,-1.552,-0.55],
      [-1.553,-2.192,-0.55],
      [1.547,2.179,3.432],
      [-2.164,1.537,3.391],
      [2.156,-1.552,3.389],
      [-1.553,-2.192,3.347],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.161,1.549],[-1.55,-2.18]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.68,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 3.32,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.159,-1.54],[1.55,2.19]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.72,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.55,2.19],[-2.161,1.549]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.72,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.55,-2.18],[2.159,-1.54]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.68,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "spui-10-amsterdam",
  name: "Spui 10 (Amsterdam)",
  description: "Spui 10 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005004?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
