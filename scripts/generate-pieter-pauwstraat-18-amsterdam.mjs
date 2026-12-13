// Pieter Pauwstraat 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178863",
  origin: [121615.46,485744.1],
  groundHeight: 44.04,
  groundSamplePoints: [[7.732,-0.622],[7.756,-2.03],[7.708,0.785],[8.782,-0.605]],
  groundNapM: 1.05,
  parts: [
  {
    vertices: [
      [-6.477,-2.135,-0.55],
      [-6.431,3.416,-0.55],
      [6.44,2.157,-0.55],
      [6.43,-3.472,-0.55],
      [4.116,-3.233,-0.55],
      [4.318,2.365,-0.55],
      [-6.477,-2.135,14.14],
      [4.116,-3.233,14.739],
      [4.116,-3.233,15.018],
      [4.318,2.365,14.727],
      [4.318,2.365,15.063],
      [6.44,2.157,14.504],
      [-6.431,3.416,14.172],
      [6.43,-3.472,14.496],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [7,8,6],
      [6,4,7],
      [9,10,8],
      [8,7,9],
      [5,9,11],
      [11,2,5],
      [6,1,0],
      [1,6,12],
      [1,12,5],
      [9,5,12],
      [10,9,12],
      [13,4,3],
      [4,13,7],
      [2,11,13],
      [13,3,2],
      [6,8,10],
      [10,12,6],
      [9,7,11],
      [13,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.43,-3.461],[6.334,2.17]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.01,0.604],[5.09,7.42,0.58],[8.32,10.65,0.58],[11.55,13.88,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.52,
    sill: true,
    ledge: 4.53,
    top: {"center":2.82,"width":4.55,"peak":16.91,"eave":14.37,"form":"tuit","depth":0.17},
  },
  {
    line: [[-6.431,3.428],[-6.478,-2.123]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.89,0.598],[4.97,7.22,0.58],[8.12,10.36,0.58],[11.26,13.51,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pieter-pauwstraat-18-amsterdam",
  name: "Pieter Pauwstraat 18 (Amsterdam)",
  description: "Pieter Pauwstraat 18 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01146/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004381?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
