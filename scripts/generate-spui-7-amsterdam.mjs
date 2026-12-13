// Spui 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175732",
  origin: [121198.73,486892.98],
  groundHeight: 44.159,
  groundSamplePoints: [[-0.984,2.815],[-2.027,2.452],[0.059,3.178],[-1.329,3.807]],
  groundNapM: 1.169,
  parts: [
  {
    vertices: [
      [2.615,-0.823,-0.55],
      [-1.558,-2.275,-0.55],
      [-2.628,0.803,-0.55],
      [1.544,2.254,-0.55],
      [2.615,-0.823,3.162],
      [1.544,2.254,3.16],
      [-2.628,0.803,3.148],
      [-1.558,-2.275,3.15],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,3],
      [5,3,6],
      [6,2,1],
      [1,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.546,2.266],[-2.626,0.814]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.47,0.72]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.617,-0.813],[1.546,2.266]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.48,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.555,-2.265],[2.617,-0.813]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.47,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.626,0.814],[-1.555,-2.265]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.47,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "spui-7-amsterdam",
  name: "Spui 7 (Amsterdam)",
  description: "Spui 7 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_00993/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005004?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
