// Tweede Lindendwarsstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173652",
  origin: [120660.46,488084.69],
  groundHeight: 44.135,
  groundSamplePoints: [[7.958,1.941],[7.408,4.17],[8.508,-0.288],[8.977,2.193]],
  groundNapM: 1.145,
  parts: [
  {
    vertices: [
      [-7.754,2.803,-0.55],
      [5.548,6.086,-0.55],
      [7.494,-1.797,-0.55],
      [7.402,-1.827,-0.55],
      [7.649,-2.853,-0.55],
      [-5.566,-6.03,-0.55],
      [5.548,6.086,11.085],
      [-7.754,2.803,11.109],
      [-5.566,-6.03,11.089],
      [7.649,-2.853,11.064],
      [7.402,-1.827,11.067],
      [7.494,-1.797,11.067],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,6],
      [6,1,0],
      [9,5,4],
      [5,9,8],
      [3,10,9],
      [9,4,3],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.754,2.791],[-5.566,-6.042]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.58,2.64,0.657],[4.05,5.59,0.65],[6.6,8.14,0.65],[9.15,10.69,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.05,
    sill: false,
    ledge: 3.1,
  },
  {
    line: [[7.748,-2.84],[5.547,6.075]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.57,0.66],[3.76,5.3,0.65],[6.31,7.84,0.65],[8.85,10.39,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-lindendwarsstraat-7-amsterdam",
  name: "Tweede Lindendwarsstraat 7 (Amsterdam)",
  description: "Tweede Lindendwarsstraat 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00135/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002588?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
