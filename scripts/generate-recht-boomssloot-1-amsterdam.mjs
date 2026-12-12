// Recht Boomssloot 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182406",
  origin: [121929.84,487392.85],
  groundHeight: 44.701,
  groundSamplePoints: [[-2.337,-3.573],[-1.247,-4.562],[-3.428,-2.585],[-3.043,-4.351]],
  groundNapM: 1.711,
  parts: [
  {
    vertices: [
      [2.797,2.429,-0.55],
      [0.849,-4.436,-0.55],
      [0.749,-4.548,-0.55],
      [-3.611,-0.593,-0.55],
      [0.793,4.263,-0.55],
      [-1.875,1.322,-0.55],
      [1.663,-1.569,-0.55],
      [0.793,4.263,12.383],
      [-1.875,1.322,18.559],
      [-3.611,-0.593,14.02],
      [0.749,-4.548,14.084],
      [0.849,-4.436,14.346],
      [2.797,2.429,12.56],
      [1.663,-1.569,18.458],
      [1.663,-1.569,19.022],
      [-1.298,0.95,18.763],
      [-1.298,0.95,18.424],
      [-1.672,1.143,18.569],
    ],
    faces: [
      [5,4,0],
      [3,6,1],
      [1,2,3],
      [6,5,0],
      [5,6,3],
      [7,4,5],
      [5,8,7],
      [9,3,2],
      [2,10,9],
      [1,11,10],
      [10,2,1],
      [9,5,3],
      [5,9,8],
      [4,7,0],
      [12,0,7],
      [13,14,11],
      [1,6,11],
      [13,11,6],
      [16,17,15],
      [0,12,6],
      [13,6,12],
      [16,15,13],
      [14,13,15],
      [8,17,16],
      [12,7,13],
      [16,13,7],
      [8,16,7],
      [11,15,17],
      [17,8,9],
      [9,10,11],
      [15,11,14],
      [17,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.611,-0.596],[0.75,-4.551]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.1,0.72],[4.29,6.1,0.65],[7.11,8.92,0.65],[9.93,11.74,0.65],[12.75,14.56,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.92,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-1-amsterdam",
  name: "Recht Boomssloot 1",
  description: "De gevel aan de waterzijde is circa 5,89 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00596/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
