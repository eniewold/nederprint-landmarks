// Lijnbaansstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239393",
  origin: [120459.85,487015.26],
  groundHeight: 43.594,
  groundSamplePoints: [[-2.625,5.722],[-4.107,4.99],[-1.144,6.454],[-3.09,6.664]],
  groundNapM: 0.604,
  parts: [
  {
    vertices: [
      [-4.989,3.036,-0.55],
      [0.886,6.079,-0.55],
      [5.038,-3.182,-0.55],
      [4.822,-3.296,-0.55],
      [4.753,-3.181,-0.55],
      [-0.892,-6.104,-0.55],
      [-1.263,-5.277,-0.55],
      [4.458,-1.891,-0.55],
      [-4.989,3.036,6.903],
      [-1.263,-5.277,4.945],
      [-1.263,-5.277,6.921],
      [4.458,-1.891,4.913],
      [4.458,-1.891,6.898],
      [-0.892,-6.104,5.066],
      [4.753,-3.181,5.084],
      [4.822,-3.296,5.102],
      [5.038,-3.182,5.102],
      [0.886,6.079,6.881],
    ],
    faces: [
      [7,0,1],
      [4,2,3],
      [4,5,6],
      [0,7,6],
      [2,4,7],
      [4,6,7],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [12,9,11],
      [9,12,10],
      [9,6,5],
      [5,13,9],
      [14,4,3],
      [3,15,14],
      [15,3,2],
      [2,16,15],
      [0,8,17],
      [17,1,0],
      [13,5,4],
      [4,14,13],
      [7,11,2],
      [16,2,11],
      [1,17,11],
      [11,7,1],
      [12,11,17],
      [14,15,16],
      [9,13,14],
      [14,16,11],
      [11,9,14],
      [8,10,12],
      [12,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.892,-6.092],[5.037,-3.171]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.22,0.672],[3.26,4.36,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 5.0,
    sill: false,
    ledge: 2.74,
  },
  {
    line: [[0.936,5.976],[-4.99,3.048]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.15,0.672],[4.34,6.21,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansstraat-2-amsterdam",
  name: "Lijnbaansstraat 2 (Amsterdam)",
  description: "Lijnbaansstraat 2 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004181?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
