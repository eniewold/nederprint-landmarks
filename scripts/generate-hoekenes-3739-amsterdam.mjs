// Hoekenes 37–39 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012099153",
  origin: [114985.79,485828.89],
  groundHeight: 42.689,
  groundSamplePoints: [[0.691,-10.372],[-5.469,8.899]],
  groundNapM: -0.301,
  parts: [
  {
    vertices: [
      [7.464,-6.885,-0.55],
      [-2.096,-9.833,-0.55],
      [-7.462,6.861,-0.55],
      [2.098,9.798,-0.55],
      [-2.096,-9.833,14.517],
      [7.464,-6.885,14.422],
      [2.098,9.798,14.419],
      [-7.462,6.861,14.513],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-7.462,6.874],[-2.097,-9.819]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.73,0.72],[3.92,5.64,0.65],[6.65,8.37,0.65],[9.38,11.1,0.65],[12.11,13.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.47,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-3739-amsterdam",
  name: "Hoekenes 37–39",
  description: "De gevel aan de waterzijde is circa 17,53 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_23_10_57_25_00722/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
