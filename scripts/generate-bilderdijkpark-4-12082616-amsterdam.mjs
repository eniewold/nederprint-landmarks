// Bilderdijkpark 4 · pand 082616 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012082616",
  origin: [119754.17,487246.15],
  groundHeight: 44.849,
  groundSamplePoints: [[2.643,5.287],[4.874,4.158],[0.413,6.417],[3.118,6.224]],
  groundNapM: 1.859,
  parts: [
  {
    vertices: [
      [-6.49,-1.825,-0.55],
      [-2.425,6.34,-0.55],
      [6.495,1.82,-0.55],
      [2.432,-6.344,-0.55],
      [-2.425,6.34,2.791],
      [-6.49,-1.825,4.5],
      [6.495,1.82,2.829],
      [2.432,-6.344,4.538],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.494,1.824],[-2.427,6.342]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.22,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkpark-4-12082616-amsterdam",
  name: "Bilderdijkpark 4 · pand 082616",
  description: "De gevel aan de waterzijde is circa 10,0 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/17/TMX7316010203-001878/pano_0001_000056/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
