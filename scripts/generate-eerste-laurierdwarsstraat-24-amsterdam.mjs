// Eerste Laurierdwarsstraat 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169896",
  origin: [120524.74,487243.92],
  groundHeight: 43.602,
  groundSamplePoints: [[5.297,2.002],[4.955,2.903],[5.639,1.1],[6.279,2.374]],
  groundNapM: 0.612,
  parts: [
  {
    vertices: [
      [-5.701,-0.411,-0.55],
      [3.351,3.313,-0.55],
      [4.72,-0.292,-0.55],
      [-2.129,-3.11,-0.55],
      [-2.941,-1.136,-0.55],
      [-5.046,-2.002,-0.55],
      [-3.036,-1.176,-0.55],
      [-4.396,0.125,-0.55],
      [-4.396,0.125,8.682],
      [-5.701,-0.411,8.596],
      [3.351,3.313,11.441],
      [-4.396,0.125,11.594],
      [-5.046,-2.002,8.377],
      [-3.036,-1.176,8.508],
      [-3.036,-1.176,11.403],
      [-2.941,-1.136,11.402],
      [-2.129,-3.11,11.182],
      [4.72,-0.292,11.047],
    ],
    faces: [
      [7,6,5],
      [5,0,7],
      [4,1,2],
      [2,3,4],
      [6,7,4],
      [1,4,7],
      [0,9,7],
      [8,7,9],
      [8,11,10],
      [1,7,8],
      [8,10,1],
      [12,5,6],
      [6,13,12],
      [14,8,13],
      [8,14,11],
      [16,4,3],
      [4,16,15],
      [17,3,2],
      [3,17,16],
      [12,0,5],
      [0,12,9],
      [13,6,4],
      [13,15,14],
      [15,13,4],
      [1,10,17],
      [17,2,1],
      [13,8,12],
      [9,12,8],
      [15,16,17],
      [11,14,15],
      [17,10,15],
      [11,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.719,-0.28],[3.351,3.325]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.06,0.72],[5.14,7.35,0.58],[8.25,10.47,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.11,
    sill: true,
    ledge: 4.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-laurierdwarsstraat-24-amsterdam",
  name: "Eerste Laurierdwarsstraat 24 (Amsterdam)",
  description: "Eerste Laurierdwarsstraat 24 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002550/pano_0000_000218/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002548?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
