// Olifantswerf 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180589",
  origin: [123198.18,487322.89],
  groundHeight: 44.195,
  groundSamplePoints: [[-4.055,4.008],[-4.951,3.101],[-3.158,4.915],[-4.802,4.746]],
  groundNapM: 1.205,
  parts: [
  {
    vertices: [
      [-4.887,1.256,-0.55],
      [-1.302,4.884,-0.55],
      [4.893,-1.241,-0.55],
      [1.308,-4.869,-0.55],
      [-1.302,4.884,13.749],
      [-4.887,1.256,13.754],
      [4.893,-1.241,13.81],
      [1.308,-4.869,13.815],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.307,-4.879],[4.892,-1.252]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.26,0.554],[4.45,6.67,0.554],[7.68,9.9,0.554],[10.91,13.13,0.554]],
    depth: 0.41,
    arch: 0,
    crown: 13.77,
    sill: false,
    ledge: 3.78,
  },
  {
    line: [[-1.302,4.873],[-4.887,1.245]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.25,0.555],[4.44,6.64,0.555],[7.65,9.86,0.555],[10.87,13.07,0.555]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "olifantswerf-10-amsterdam",
  name: "Olifantswerf 10 (Amsterdam)",
  description: "Olifantswerf 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/18/TMX7316010203-002048/pano_0000_000512/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005359?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
