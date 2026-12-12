// Plein '40-'45 2 · pand 144055 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012144055",
  origin: [116490.21,488110.45],
  groundHeight: 43.401,
  groundSamplePoints: [[10.137,-2.662],[10.724,-0.428],[9.55,-4.897],[11.153,-2.929]],
  groundNapM: 0.411,
  parts: [
  {
    vertices: [
      [10.001,2.148,-0.55],
      [7.655,-6.79,-0.55],
      [-10.001,-2.153,-0.55],
      [-7.653,6.784,-0.55],
      [7.655,-6.79,3.437],
      [10.001,2.148,3.43],
      [-7.653,6.784,3.435],
      [-10.001,-2.153,3.442],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.658,-6.789],[10.005,2.15]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.75,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.39,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plein-40-45-2-12144055-amsterdam",
  name: "Plein '40-'45 2 · pand 144055",
  description: "De gevel aan de waterzijde is circa 9,24 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-02_12-00-03_01172/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
