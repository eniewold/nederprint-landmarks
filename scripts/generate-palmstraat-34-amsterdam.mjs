// Palmstraat 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169310",
  origin: [120747.53,488331.1],
  groundHeight: 43.312,
  groundSamplePoints: [[-1.387,5.854],[-6.977,4.532],[4.204,7.177],[-1.628,6.876]],
  groundNapM: 0.322,
  parts: [
  {
    vertices: [
      [-12.257,1.907,-0.55],
      [10.105,7.196,-0.55],
      [12.253,-1.879,-0.55],
      [-10.11,-7.168,-0.55],
      [11.153,2.767,-0.55],
      [-11.215,-2.497,-0.55],
      [10.105,7.196,10.431],
      [-12.257,1.907,10.46],
      [-11.215,-2.497,14.993],
      [-10.11,-7.168,10.203],
      [12.253,-1.879,10.225],
      [11.153,2.767,14.989],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [9,3,2],
      [2,10,9],
      [4,11,10],
      [10,2,4],
      [1,6,4],
      [11,4,6],
      [9,10,11],
      [11,8,9],
      [7,8,6],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-10.111,-7.18],[12.252,-1.891]],
    margin: 0.44,
    bays: 8,
    entrance: 4,
    storeys: [[0.53,3.35,0.66],[4.54,6.79,0.65],[7.8,10.04,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.68,
    sill: false,
    ledge: 3.87,
  },
  {
    line: [[10.105,7.185],[-12.257,1.896]],
    margin: 0.44,
    bays: 8,
    entrance: -1,
    storeys: [[0.53,3.43,0.66],[4.62,6.96,0.65],[7.97,10.3,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmstraat-34-amsterdam",
  name: "Palmstraat 34 (Amsterdam)",
  description: "Palmstraat 34 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 8 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004799?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
