// John Fernhouthof 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246409",
  origin: [128418.46,485683.93],
  groundHeight: 43.833,
  groundSamplePoints: [[-4.259,-4.85],[-5.386,-3.86],[-3.132,-5.84],[-4.952,-5.639]],
  groundNapM: 0.843,
  parts: [
  {
    vertices: [
      [1.11,5.805,-0.55],
      [5.619,1.847,-0.55],
      [-1.114,-5.819,-0.55],
      [-5.622,-1.861,-0.55],
      [5.619,1.847,9.937],
      [1.11,5.805,9.929],
      [-1.114,-5.819,10.007],
      [-5.622,-1.861,9.997],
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
    line: [[-5.622,-1.856],[-1.114,-5.815]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.39,0.72],[4.58,6.58,0.65],[7.59,9.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.96,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-16-amsterdam",
  name: "John Fernhouthof 16",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000563/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
