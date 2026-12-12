// Zeeburgerpad 42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012232259",
  origin: [124287.18,486658.83],
  groundHeight: 43.59,
  groundSamplePoints: [[-0.036,3.546],[0.656,3.553],[-0.729,3.54],[-0.046,4.596]],
  groundNapM: 0.6,
  parts: [
  {
    vertices: [
      [-1.408,2.193,-0.55],
      [1.361,2.22,-0.55],
      [1.399,-2.181,-0.55],
      [-1.37,-2.208,-0.55],
      [1.361,2.22,3.717],
      [-1.408,2.193,3.709],
      [1.399,-2.181,3.711],
      [-1.37,-2.208,3.704],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.362,2.21],[-1.408,2.183]],
    margin: 0.22,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.03,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.67,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-42-amsterdam",
  name: "Zeeburgerpad 42",
  description: "De gevel aan de waterzijde is circa 2,77 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_12-22-09_01583/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
