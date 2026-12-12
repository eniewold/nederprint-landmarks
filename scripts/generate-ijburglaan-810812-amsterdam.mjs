// IJburglaan 810–812 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012072944",
  origin: [128228.39,485352.84],
  groundHeight: 44.195,
  groundSamplePoints: [[-4.606,-5.242],[-4.095,-5.692],[-5.118,-4.793],[-5.299,-6.031]],
  groundNapM: 1.205,
  parts: [
  {
    vertices: [
      [-2.692,-5.131,-0.55],
      [-4.738,-3.333,-0.55],
      [2.689,5.128,-0.55],
      [4.737,3.331,-0.55],
      [0.639,-1.336,-0.55],
      [-1.131,0.776,-0.55],
      [-1.131,0.776,13.491],
      [-1.131,0.776,10.477],
      [0.639,-1.336,10.501],
      [0.639,-1.336,13.543],
      [4.737,3.331,13.57],
      [2.689,5.128,13.516],
      [-4.738,-3.333,10.499],
      [-2.692,-5.131,10.522],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [6,7,8],
      [8,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,3],
      [10,3,11],
      [7,5,1],
      [1,12,7],
      [12,1,0],
      [0,13,12],
      [4,8,0],
      [13,0,8],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.738,-3.329],[-2.692,-5.127]],
    margin: 0.22,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.27,0.72],[4.46,6.64,0.65],[7.65,9.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-810812-amsterdam",
  name: "IJburglaan 810–812",
  description: "De gevel aan de waterzijde is circa 2,72 m breed. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000488/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
