// Prinseneiland 12 · pand 238906 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012238906",
  origin: [121023.0,488862.51],
  groundHeight: 44.034,
  groundSamplePoints: [[6.542,0.399],[6.653,-1.5],[6.431,2.298]],
  groundNapM: 1.044,
  parts: [
  {
    vertices: [
      [4.973,4.12,-0.55],
      [5.416,-3.475,-0.55],
      [-4.976,-4.116,-0.55],
      [-5.421,3.494,-0.55],
      [5.197,0.286,-0.55],
      [-5.2,-0.297,-0.55],
      [-4.976,-4.116,6.177],
      [5.416,-3.475,6.184],
      [-5.2,-0.297,7.644],
      [4.973,4.12,6.176],
      [-5.421,3.494,6.207],
      [5.197,0.286,7.629],
    ],
    faces: [
      [5,1,2],
      [0,5,3],
      [5,0,4],
      [1,5,4],
      [6,2,1],
      [1,7,6],
      [6,5,2],
      [5,6,8],
      [3,10,9],
      [9,0,3],
      [10,3,5],
      [5,8,10],
      [4,11,7],
      [7,1,4],
      [0,9,4],
      [11,4,9],
      [6,7,8],
      [11,8,7],
      [10,8,9],
      [11,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.416,-3.478],[4.972,4.118]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.97,0.72],[4.16,5.84,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.48,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-12-12238906-amsterdam",
  name: "Prinseneiland 12 · pand 238906",
  description: "De gevel aan de waterzijde is circa 7,61 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000186/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
