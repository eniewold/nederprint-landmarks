// Nicolaas Hennemanhof 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012120465",
  origin: [128087.95,485582.71],
  groundHeight: 44.435,
  groundSamplePoints: [[0.191,-5.089],[5.082,0.435]],
  groundNapM: 1.445,
  parts: [
  {
    vertices: [
      [3.723,-6.44,-0.55],
      [-0.155,-3.067,-0.55],
      [-6.8,2.972,-0.55],
      [-3.722,6.475,-0.55],
      [6.818,-2.927,-0.55],
      [-0.155,-3.067,8.483],
      [3.723,-6.44,8.476],
      [6.818,-2.927,8.376],
      [-6.8,2.972,8.491],
      [-3.722,6.475,8.391],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,4,0],
      [6,1,0],
      [1,6,5],
      [4,7,0],
      [6,0,7],
      [5,2,1],
      [2,5,8],
      [9,3,2],
      [2,8,9],
      [3,9,7],
      [7,4,3],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.722,-6.436],[6.818,-2.923]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.57,0.72],[3.76,5.23,0.65],[6.24,7.72,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.36,
    sill: false,
    ledge: 3.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-hennemanhof-14-amsterdam",
  name: "Nicolaas Hennemanhof 14",
  description: "De gevel aan de waterzijde is circa 4,68 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000522/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
