// Westlandgracht 65 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012090878",
  origin: [118140.66,485204.07],
  groundHeight: 43.6,
  groundSamplePoints: [[-6.846,-0.017],[-6.841,-1.541],[-6.85,1.507],[-7.895,-0.02]],
  groundNapM: 0.61,
  parts: [
  {
    vertices: [
      [5.508,-3.042,-0.55],
      [-5.483,-3.07,-0.55],
      [-5.5,3.025,-0.55],
      [5.491,3.042,-0.55],
      [1.68,-3.051,-0.55],
      [-2.196,-3.061,-0.55],
      [-2.174,3.031,-0.55],
      [1.425,3.036,-0.55],
      [5.508,-3.042,12.551],
      [5.491,3.042,12.54],
      [1.68,-3.051,12.657],
      [-5.5,3.025,12.674],
      [-5.483,-3.07,12.768],
      [-2.196,-3.061,17.174],
      [1.425,3.036,15.116],
      [1.425,3.036,12.652],
      [-2.174,3.031,17.132],
      [1.68,-3.051,15.003],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [5,7,4],
      [7,3,4],
      [6,5,2],
      [7,5,6],
      [3,9,0],
      [8,0,9],
      [8,4,0],
      [4,8,10],
      [11,2,1],
      [1,12,11],
      [12,1,5],
      [5,13,12],
      [6,16,15],
      [15,7,6],
      [14,15,16],
      [7,15,9],
      [9,3,7],
      [2,11,6],
      [16,6,11],
      [15,14,17],
      [17,10,15],
      [10,5,4],
      [10,17,13],
      [5,10,13],
      [12,16,11],
      [16,12,13],
      [8,9,10],
      [15,10,9],
      [14,16,13],
      [13,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.504,3.034],[-5.487,-3.061]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,2.88,0.72],[4.07,6.18,0.65],[7.19,9.31,0.65],[10.32,12.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.36,
    sill: false,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "westlandgracht-65-amsterdam",
  name: "Westlandgracht 65",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_09_07_51_00273/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
