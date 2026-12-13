// Olifantswerf 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170390",
  origin: [123226.86,487351.91],
  groundHeight: 44.188,
  groundSamplePoints: [[-4.056,4.009],[-4.952,3.102],[-3.16,4.916],[-4.803,4.747]],
  groundNapM: 1.198,
  parts: [
  {
    vertices: [
      [-4.888,1.257,-0.55],
      [-1.304,4.884,-0.55],
      [4.891,-1.239,-0.55],
      [1.307,-4.867,-0.55],
      [-1.304,4.884,13.75],
      [-4.888,1.257,13.771],
      [4.891,-1.239,13.816],
      [1.307,-4.867,13.836],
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
    line: [[1.306,-4.878],[4.89,-1.25]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.26,0.554],[4.45,6.67,0.554],[7.68,9.91,0.554],[10.92,13.14,0.554]],
    depth: 0.41,
    arch: 0,
    crown: 13.78,
    sill: false,
    ledge: 3.78,
  },
  {
    line: [[-1.304,4.874],[-4.888,1.246]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.25,0.554],[4.44,6.64,0.554],[7.65,9.86,0.554],[10.87,13.08,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "olifantswerf-2-amsterdam",
  name: "Olifantswerf 2 (Amsterdam)",
  description: "Olifantswerf 2 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/18/TMX7316010203-002048/pano_0000_000518/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005359?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
