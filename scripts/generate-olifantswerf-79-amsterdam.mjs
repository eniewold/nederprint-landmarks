// Olifantswerf 79 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180582",
  origin: [123238.38,487295.62],
  groundHeight: 44.165,
  groundSamplePoints: [[4.822,-4.754],[3.41,-6.184],[6.234,-3.323],[5.569,-5.491]],
  groundNapM: 1.175,
  parts: [
  {
    vertices: [
      [6.686,-0.934,-0.55],
      [1.037,-6.656,-0.55],
      [-6.681,0.944,-0.55],
      [-1.036,6.669,-0.55],
      [-6.681,0.944,14.199],
      [1.037,-6.656,14.187],
      [6.686,-0.934,14.191],
      [-1.036,6.669,14.203],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,6,5],
      [5,1,0],
      [3,7,6],
      [6,0,3],
      [5,2,1],
      [2,5,4],
      [4,3,2],
      [3,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.037,-6.667],[6.685,-0.944]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.51,0.65],[6.52,8.18,0.65],[9.19,10.84,0.65],[11.85,13.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.15,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "olifantswerf-79-amsterdam",
  name: "Olifantswerf 79",
  description: "De gevel aan de waterzijde is circa 8,04 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01824/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
