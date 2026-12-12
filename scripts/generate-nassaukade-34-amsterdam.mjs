// Nassaukade 34 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012163611",
  origin: [120446.09,488431.05],
  groundHeight: 43.724,
  groundSamplePoints: [[6.333,-6.653],[5.121,-7.508],[7.546,-5.798],[6.938,-7.511]],
  groundNapM: 0.734,
  parts: [
  {
    vertices: [
      [7.979,-3.84,-0.55],
      [3.129,-7.259,-0.55],
      [-7.683,3.48,-0.55],
      [-3.566,7.566,-0.55],
      [3.129,-7.259,17.346],
      [7.979,-3.84,17.314],
      [-3.566,7.566,16.263],
      [-7.683,3.48,16.358],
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
    line: [[3.13,-7.26],[7.98,-3.84]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.73,0.72],[3.92,5.65,0.65],[6.66,8.39,0.65],[9.4,11.14,0.65],[12.15,13.88,0.65],[14.89,16.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.26,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-34-amsterdam",
  name: "Nassaukade 34",
  description: "De gevel aan de waterzijde is circa 5,93 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01285/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
