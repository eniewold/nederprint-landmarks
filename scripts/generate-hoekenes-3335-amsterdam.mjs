// Hoekenes 33–35 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012110257",
  origin: [114980.39,485845.71],
  groundHeight: 42.552,
  groundSamplePoints: [[-5.528,8.994],[-5.852,9.993]],
  groundNapM: -0.438,
  parts: [
  {
    vertices: [
      [7.498,-7.022,-0.55],
      [-2.062,-9.959,-0.55],
      [-7.489,6.927,-0.55],
      [2.021,10.006,-0.55],
      [-2.062,-9.959,14.668],
      [7.498,-7.022,14.556],
      [2.021,10.006,14.582],
      [-7.489,6.927,14.693],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.02,10.019],[-7.49,6.94]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.68,0.65],[6.69,8.42,0.65],[9.43,11.17,0.65],[12.18,13.92,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.56,
    sill: false,
    ledge: 3.27,
  },
  {
    line: [[-7.49,6.94],[-2.062,-9.946]],
    margin: 0.71,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,2.76,0.65],[3.95,5.7,0.65],[6.71,8.47,0.65],[9.48,11.23,0.65],[12.24,13.99,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-3335-amsterdam",
  name: "Hoekenes 33–35",
  description: "De gevel aan de waterzijde is circa 10,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_23_10_57_25_00902/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
