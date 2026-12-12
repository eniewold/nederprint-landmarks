// Henri Berssenbruggehof 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012120790",
  origin: [128177.04,485682.46],
  groundHeight: 43.368,
  groundSamplePoints: [[-0.47,-5.037],[4.928,1.119]],
  groundNapM: 0.378,
  parts: [
  {
    vertices: [
      [-6.262,1.841,-0.55],
      [-2.649,5.963,-0.55],
      [6.267,-1.855,-0.55],
      [2.649,-5.983,-0.55],
      [-2.649,5.963,9.465],
      [-6.262,1.841,9.51],
      [6.267,-1.855,9.585],
      [2.649,-5.983,9.63],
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
    line: [[2.648,-5.979],[6.267,-1.85]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.97,0.72],[4.16,6.03,0.65],[7.04,8.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.55,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "henri-berssenbruggehof-13-amsterdam",
  name: "Henri Berssenbruggehof 13",
  description: "De gevel aan de waterzijde is circa 5,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000535/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
