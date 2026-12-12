// John Fernhouthof 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246394",
  origin: [128484.15,485627.73],
  groundHeight: 43.846,
  groundSamplePoints: [[-4.253,-4.844],[-5.323,-3.904],[-3.182,-5.785]],
  groundNapM: 0.856,
  parts: [
  {
    vertices: [
      [-1.22,-5.715,-0.55],
      [-5.503,-1.953,-0.55],
      [1.23,5.716,-0.55],
      [5.514,1.955,-0.55],
      [-1.604,-5.378,-0.55],
      [5.237,2.198,-0.55],
      [5.237,2.198,6.687],
      [1.23,5.716,6.715],
      [5.514,1.955,9.667],
      [5.237,2.198,9.807],
      [-5.503,-1.953,6.784],
      [-1.604,-5.378,6.756],
      [-1.22,-5.715,9.693],
      [-1.604,-5.378,9.887],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [2,7,6],
      [6,5,2],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [7,2,1],
      [1,10,7],
      [11,1,4],
      [1,11,10],
      [3,8,0],
      [12,0,8],
      [11,4,0],
      [11,12,13],
      [12,11,0],
      [9,6,11],
      [11,13,9],
      [7,10,11],
      [11,6,7],
      [12,8,9],
      [9,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.503,-1.949],[-1.221,-5.711]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.36,0.72],[4.55,6.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.72,
    sill: false,
    ledge: 3.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-46-amsterdam",
  name: "John Fernhouthof 46",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000572/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
