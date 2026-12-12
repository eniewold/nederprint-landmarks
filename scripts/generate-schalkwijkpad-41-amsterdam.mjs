// Schalkwijkpad 41 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012065869",
  origin: [127247.91,478540.15],
  groundHeight: 41.602,
  groundSamplePoints: [[0.347,6.587],[-0.776,6.646],[1.47,6.527],[0.403,7.635]],
  groundNapM: -1.388,
  parts: [
  {
    vertices: [
      [-1.971,5.357,-0.55],
      [2.523,5.119,-0.55],
      [1.965,-5.354,-0.55],
      [-2.527,-5.121,-0.55],
      [-1.971,5.357,11.427],
      [2.038,-3.986,-0.55],
      [-2.078,-5.144,-0.55],
      [2.523,5.119,11.434],
      [2.038,-3.986,11.422],
      [2.038,-3.986,8.605],
      [-2.004,-3.861,11.416],
      [-2.004,-3.861,8.574],
      [-2.527,-5.121,11.413],
      [-2.078,-5.144,11.414],
      [-2.078,-5.144,8.475],
      [1.965,-5.354,8.499],
    ],
    faces: [
      [0,1,5],
      [5,2,6],
      [6,3,0],
      [0,5,6],
      [0,4,1],
      [7,1,4],
      [1,7,9],
      [9,5,1],
      [8,9,7],
      [10,11,9],
      [9,8,10],
      [12,0,3],
      [0,12,4],
      [11,10,13],
      [13,14,11],
      [14,3,6],
      [14,13,12],
      [3,14,12],
      [5,9,15],
      [15,2,5],
      [14,6,2],
      [2,15,14],
      [8,7,10],
      [12,13,10],
      [4,10,7],
      [4,12,10],
      [9,11,15],
      [14,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.522,5.119],[-1.971,5.358]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,2.94,0.72],[4.13,5.76,0.65],[6.77,8.39,0.65],[9.4,11.03,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.39,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "schalkwijkpad-41-amsterdam",
  name: "Schalkwijkpad 41",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_00536/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
