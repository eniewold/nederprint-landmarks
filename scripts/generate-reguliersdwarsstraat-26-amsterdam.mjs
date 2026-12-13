// Reguliersdwarsstraat 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254543",
  origin: [121151.13,486616.93],
  groundHeight: 44.723,
  groundSamplePoints: [[-2.094,-4.577],[-4.974,-3.919],[0.787,-5.235],[-2.327,-5.601]],
  groundNapM: 1.733,
  parts: [
  {
    vertices: [
      [-7.552,-1.938,-0.55],
      [-3.259,4.456,-0.55],
      [6.915,2.269,-0.55],
      [3.969,-4.57,-0.55],
      [0.838,-3.744,-0.55],
      [3.969,-4.57,12.926],
      [6.915,2.269,12.826],
      [0.838,-3.744,12.906],
      [-7.552,-1.938,12.86],
      [-3.259,4.456,12.77],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [1,4,0],
      [2,6,3],
      [5,3,6],
      [7,4,3],
      [3,5,7],
      [8,0,4],
      [4,7,8],
      [1,9,2],
      [6,2,9],
      [9,1,0],
      [0,8,9],
      [5,6,7],
      [9,8,7],
      [9,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.914,2.262],[-3.26,4.45]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.0,0.507],[4.19,6.16,0.507],[7.17,9.13,0.507],[10.14,12.11,0.507]],
    depth: 0.41,
    arch: 0,
    crown: 12.75,
    sill: false,
    ledge: 3.52,
  },
  {
    line: [[-7.554,-1.945],[3.968,-4.577]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.02,0.57],[4.21,6.2,0.57],[7.21,9.19,0.57],[10.2,12.19,0.57]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-26-amsterdam",
  name: "Reguliersdwarsstraat 26 (Amsterdam)",
  description: "Reguliersdwarsstraat 26 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/13/TMX7316010203-002932/pano_0002_000017/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
