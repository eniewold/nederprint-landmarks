// Soesterberghof 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012063763",
  origin: [127289.64,478624.84],
  groundHeight: 41.595,
  groundSamplePoints: [[-0.351,-6.618],[-1.445,-6.56],[0.743,-6.676],[-0.406,-7.667]],
  groundNapM: -1.395,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.91,-5.386,-0.55],
      [-2.468,-5.154,-0.55],
      [-1.902,5.393,-0.55],
      [2.47,5.158,-0.55],
      [-2.468,-5.154,11.439],
      [1.91,-5.386,11.45],
      [2.47,5.158,11.44],
      [-1.902,5.393,11.429],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.468,-5.154],[1.909,-5.386]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.49,0.65],[6.5,8.12,0.65],[9.13,10.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.4,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "soesterberghof-58-amsterdam",
  name: "Soesterberghof 58",
  description: "De gevel aan de waterzijde is circa 4,38 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-24_10-08-57_03557/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
