// Violette Corneliushof 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248120",
  origin: [128745.72,485408.03],
  groundHeight: 44.611,
  groundSamplePoints: [[-5.631,0.699],[1.509,-5.398]],
  groundNapM: 1.621,
  parts: [
  {
    vertices: [
      [-6.687,-2.556,-0.55],
      [1.378,6.645,-0.55],
      [1.544,6.496,-0.55],
      [1.763,6.744,-0.55],
      [6.628,2.472,-0.55],
      [0.546,-4.498,-0.55],
      [-1.551,-6.839,-0.55],
      [-6.687,-2.556,8.945],
      [-1.551,-6.839,8.855],
      [0.546,-4.498,8.879],
      [6.628,2.472,8.952],
      [1.763,6.744,9.041],
      [1.544,6.496,9.038],
      [1.378,6.645,9.042],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [0,5,6],
      [5,0,2],
      [5,2,4],
      [8,0,6],
      [0,8,7],
      [5,9,8],
      [8,6,5],
      [4,10,9],
      [9,5,4],
      [12,3,2],
      [3,12,11],
      [1,13,12],
      [12,2,1],
      [3,11,10],
      [10,4,3],
      [7,1,0],
      [1,7,13],
      [10,11,12],
      [8,9,7],
      [13,7,12],
      [10,12,9],
      [12,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.686,-2.553],[-1.55,-6.835]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.73,0.72],[3.92,5.55,0.65],[6.56,8.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.83,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "violette-corneliushof-7-amsterdam",
  name: "Violette Corneliushof 7",
  description: "De gevel aan de waterzijde is circa 6,69 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000606/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
