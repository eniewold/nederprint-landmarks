// Bethaniënstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178193",
  origin: [121662.51,487221.19],
  groundHeight: 43.586,
  groundSamplePoints: [[2.52,4.59],[3.947,3.812],[1.092,5.367],[3.022,5.512]],
  groundNapM: 0.596,
  parts: [
  {
    vertices: [
      [-0.98,4.959,-0.55],
      [4.729,1.849,-0.55],
      [1.139,-4.826,-0.55],
      [-4.775,-2.009,-0.55],
      [-1.758,-3.446,-0.55],
      [1.931,3.373,-0.55],
      [1.931,3.373,13.118],
      [-0.98,4.959,11.005],
      [4.729,1.849,11.046],
      [-4.775,-2.009,10.966],
      [-1.758,-3.446,13.093],
      [1.139,-4.826,11.01],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [9,0,3],
      [0,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,6],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.729,1.849],[-0.981,4.959]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.14,0.666],[5.22,7.51,0.58],[8.41,10.7,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.34,
    sill: true,
    ledge: 4.66,
  },
  {
    line: [[-4.775,-2.008],[1.138,-4.826]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.13,0.668],[5.21,7.5,0.58],[8.4,10.69,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bethanienstraat-2-amsterdam",
  name: "Bethaniënstraat 2 (Amsterdam)",
  description: "Bethaniënstraat 2 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001662/pano_0000_000185/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002919?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
