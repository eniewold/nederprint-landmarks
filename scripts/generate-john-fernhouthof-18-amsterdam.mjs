// John Fernhouthof 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246408",
  origin: [128422.85,485680.07],
  groundHeight: 43.829,
  groundSamplePoints: [[-4.253,-4.85],[-3.182,-5.79],[-5.324,-3.91],[-4.945,-5.639]],
  groundNapM: 0.839,
  parts: [
  {
    vertices: [
      [1.229,5.707,-0.55],
      [5.514,1.949,-0.55],
      [-1.22,-5.72,-0.55],
      [-5.504,-1.959,-0.55],
      [5.514,1.949,9.714],
      [1.229,5.707,9.729],
      [-1.22,-5.72,9.774],
      [-5.504,-1.959,9.789],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.504,-1.955],[-1.22,-5.716]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.31,0.72],[4.5,6.43,0.65],[7.44,9.38,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.74,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-18-amsterdam",
  name: "John Fernhouthof 18",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000564/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
