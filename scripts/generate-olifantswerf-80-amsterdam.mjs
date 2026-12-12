// Olifantswerf 80 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169288",
  origin: [123244.07,487301.38],
  groundHeight: 44.145,
  groundSamplePoints: [[4.818,-4.752],[6.249,-3.302],[3.387,-6.202],[5.566,-5.49]],
  groundNapM: 1.155,
  parts: [
  {
    vertices: [
      [6.72,-0.893,-0.55],
      [0.996,-6.694,-0.55],
      [-6.726,0.909,-0.55],
      [-1.004,6.713,-0.55],
      [0.996,-6.694,14.222],
      [6.72,-0.893,14.221],
      [-1.004,6.713,14.227],
      [-6.726,0.909,14.227],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.995,-6.704],[6.72,-0.904]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.52,0.65],[6.53,8.2,0.65],[9.21,10.87,0.65],[11.88,13.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.18,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "olifantswerf-80-amsterdam",
  name: "Olifantswerf 80",
  description: "De gevel aan de waterzijde is circa 8,15 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01822/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
