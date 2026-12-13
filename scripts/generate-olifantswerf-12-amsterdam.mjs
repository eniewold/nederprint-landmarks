// Olifantswerf 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180587",
  origin: [123191.01,487315.63],
  groundHeight: 44.239,
  groundSamplePoints: [[-4.054,4.013],[-4.95,3.106],[-3.158,4.92],[-4.801,4.751]],
  groundNapM: 1.249,
  parts: [
  {
    vertices: [
      [-4.885,1.261,-0.55],
      [-1.301,4.888,-0.55],
      [4.894,-1.237,-0.55],
      [1.308,-4.863,-0.55],
      [-1.301,4.888,13.707],
      [-4.885,1.261,13.689],
      [4.894,-1.237,13.777],
      [1.308,-4.863,13.759],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.308,-4.874],[4.894,-1.247]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.555],[4.44,6.65,0.555],[7.66,9.86,0.555],[10.87,13.08,0.555]],
    depth: 0.41,
    arch: 0,
    crown: 13.72,
    sill: false,
    ledge: 3.77,
  },
  {
    line: [[-1.301,4.878],[-4.886,1.25]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.23,0.555],[4.42,6.61,0.555],[7.62,9.82,0.555],[10.83,13.02,0.555]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "olifantswerf-12-amsterdam",
  name: "Olifantswerf 12 (Amsterdam)",
  description: "Olifantswerf 12 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/18/TMX7316010203-002048/pano_0000_000509/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005359?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
