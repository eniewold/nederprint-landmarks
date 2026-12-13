// Marnixstraat 142 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169809",
  origin: [120233.13,487579.03],
  groundHeight: 44.373,
  groundSamplePoints: [[6.949,-2.723],[7.525,-1.26],[6.372,-4.187],[7.926,-3.108]],
  groundNapM: 1.383,
  parts: [
  {
    vertices: [
      [-4.53,5.154,-0.55],
      [6.85,0.689,-0.55],
      [5.718,-2.185,-0.55],
      [5.095,-1.933,-0.55],
      [3.97,-4.939,-0.55],
      [-6.837,-0.699,-0.55],
      [-5.618,2.395,-0.55],
      [-4.53,5.154,13.014],
      [-5.618,2.395,15.828],
      [-6.837,-0.699,12.414],
      [5.095,-1.933,16.041],
      [5.718,-2.185,16.054],
      [6.85,0.689,13.122],
      [3.97,-4.939,12.747],
    ],
    faces: [
      [3,0,1],
      [1,2,3],
      [3,4,5],
      [0,3,6],
      [6,3,5],
      [7,0,6],
      [6,8,7],
      [9,6,5],
      [6,9,8],
      [10,3,2],
      [2,11,10],
      [1,12,2],
      [11,2,12],
      [0,7,1],
      [12,1,7],
      [9,5,4],
      [4,13,9],
      [3,10,13],
      [13,4,3],
      [10,11,12],
      [7,8,10],
      [10,12,7],
      [8,9,10],
      [13,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.535,5.163],[-6.842,-0.689]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.67,0.653],[4.75,6.84,0.58],[7.74,9.83,0.58],[10.73,12.82,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.46,
    sill: true,
    ledge: 4.19,
    top: {"center":3.15,"width":5.21,"peak":15.85,"eave":13.31,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-142-amsterdam",
  name: "Marnixstraat 142 (Amsterdam)",
  description: "Marnixstraat 142 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
