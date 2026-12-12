// Moerbeienstraat 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012062789",
  origin: [121858.51,491413.84],
  groundHeight: 44.346,
  groundSamplePoints: [[4.82,-1.334],[4.487,-2.539],[5.153,-0.129],[5.832,-1.614]],
  groundNapM: 1.356,
  courts: 0,
  parts: [
  {
    vertices: [
      [2.854,-3.371,-0.55],
      [-4.181,-1.428,-0.55],
      [-2.851,3.391,-0.55],
      [4.185,1.45,-0.55],
      [-4.181,-1.428,7.104],
      [2.854,-3.371,7.127],
      [4.185,1.45,7.122],
      [-2.851,3.391,7.099],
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
    line: [[2.853,-3.385],[4.184,1.435]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.27,0.72],[4.46,6.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.08,
    sill: false,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "moerbeienstraat-16-amsterdam",
  name: "Moerbeienstraat 16",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00115/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
