// Jacob Catskade 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159543",
  origin: [120342.92,488270.92],
  groundHeight: 43.583,
  groundSamplePoints: [[-2.691,7.047],[-1.29,7.582],[-4.093,6.512],[-3.066,8.028]],
  groundNapM: 0.593,
  parts: [
  {
    vertices: [
      [-5.013,4.717,-0.55],
      [0.593,6.856,-0.55],
      [5.007,-4.72,-0.55],
      [-0.601,-6.858,-0.55],
      [0.593,6.856,16.14],
      [-5.013,4.717,16.118],
      [5.007,-4.72,15.249],
      [-0.601,-6.858,15.228],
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
    line: [[0.593,6.855],[-5.013,4.716]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.05,0.72],[4.24,6.28,0.65],[7.29,9.33,0.65],[10.34,12.38,0.65],[13.39,15.42,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.06,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-15-amsterdam",
  name: "Jacob Catskade 15",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00320/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
