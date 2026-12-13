// Olifantswerf 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180581",
  origin: [123219.69,487344.65],
  groundHeight: 44.176,
  groundSamplePoints: [[-4.056,4.014],[-4.952,3.107],[-3.159,4.92],[-4.802,4.752]],
  groundNapM: 1.186,
  parts: [
  {
    vertices: [
      [-4.887,1.262,-0.55],
      [-1.302,4.888,-0.55],
      [4.891,-1.236,-0.55],
      [1.306,-4.862,-0.55],
      [-1.302,4.888,13.772],
      [-4.887,1.262,13.778],
      [4.891,-1.236,13.824],
      [1.306,-4.862,13.83],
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
    line: [[1.306,-4.873],[4.891,-1.246]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.26,0.554],[4.45,6.68,0.554],[7.69,9.91,0.554],[10.92,13.14,0.554]],
    depth: 0.41,
    arch: 0,
    crown: 13.78,
    sill: false,
    ledge: 3.78,
  },
  {
    line: [[-1.303,4.878],[-4.888,1.251]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.25,0.554],[4.44,6.65,0.554],[7.66,9.87,0.554],[10.88,13.1,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "olifantswerf-4-amsterdam",
  name: "Olifantswerf 4 (Amsterdam)",
  description: "Olifantswerf 4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/18/TMX7316010203-002048/pano_0000_000518/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005359?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
