// Bloemgracht 147 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167882",
  origin: [120334.53,487449.87],
  groundHeight: 43.352,
  groundSamplePoints: [[3.421,1.267],[3.911,-0.054],[2.93,2.589],[4.405,1.633]],
  groundNapM: 0.362,
  parts: [
  {
    vertices: [
      [-3.121,1.823,-0.55],
      [1.179,3.43,-0.55],
      [3.139,-1.854,-0.55],
      [-1.163,-3.451,-0.55],
      [-0.954,2.633,-0.55],
      [1.086,-2.617,-0.55],
      [1.179,3.43,8.151],
      [-0.954,2.633,10.51],
      [-1.163,-3.451,8.023],
      [1.086,-2.617,10.55],
      [3.139,-1.854,8.279],
      [-3.121,1.823,8.072],
    ],
    faces: [
      [5,1,2],
      [4,5,3],
      [3,0,4],
      [1,5,4],
      [4,7,6],
      [6,1,4],
      [8,3,5],
      [5,9,8],
      [1,6,2],
      [10,2,6],
      [8,0,3],
      [0,8,11],
      [0,11,4],
      [7,4,11],
      [10,5,2],
      [5,10,9],
      [8,9,7],
      [7,11,8],
      [6,7,9],
      [9,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.136,-1.845],[1.174,3.44]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.68,0.605],[3.87,5.45,0.605],[6.46,8.05,0.605]],
    depth: 0.41,
    arch: 0,
    crown: 8.69,
    sill: false,
    ledge: 3.2,
  },
  {
    line: [[-3.126,1.832],[-1.167,-3.442]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.64,0.604],[3.83,5.36,0.604],[6.37,7.91,0.604]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-147-amsterdam",
  name: "Bloemgracht 147 (Amsterdam)",
  description: "Bloemgracht 147 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002958?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
