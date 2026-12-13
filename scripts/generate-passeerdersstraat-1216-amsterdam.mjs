// Passeerdersstraat 12–16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173826",
  origin: [120575.81,486794.16],
  groundHeight: 43.318,
  groundSamplePoints: [[-2.468,4.628],[-4.389,3.609],[-0.547,5.647],[-2.96,5.556]],
  groundNapM: 0.328,
  parts: [
  {
    vertices: [
      [5.689,-1.474,-0.55],
      [-2.058,-5.43,-0.55],
      [-5.678,1.392,-0.55],
      [2.007,5.469,-0.55],
      [-2.058,-5.43,11.114],
      [5.689,-1.474,11.151],
      [2.007,5.469,11.184],
      [-5.678,1.392,11.145],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-2.059,-5.426],[5.689,-1.471]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.59,0.639],[3.78,5.33,0.639],[6.34,7.88,0.639],[8.89,10.44,0.639]],
    depth: 0.41,
    arch: 0,
    crown: 11.08,
    sill: false,
    ledge: 3.11,
  },
  {
    line: [[2.007,5.474],[-5.678,1.397]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.6,0.639],[3.79,5.34,0.639],[6.35,7.91,0.639],[8.92,10.47,0.639]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "passeerdersstraat-1216-amsterdam",
  name: "Passeerdersstraat 12–16 (Amsterdam)",
  description: "Passeerdersstraat 12–16 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00300/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004814?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
