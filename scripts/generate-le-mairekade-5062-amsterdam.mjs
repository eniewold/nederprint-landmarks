// Le Mairekade 50–62 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012102214",
  origin: [120646.59,489230.47],
  groundHeight: 44.196,
  groundSamplePoints: [[-1.588,-7.261],[-5.478,-6.412],[2.302,-8.111],[-1.812,-8.287]],
  groundNapM: 1.206,
  parts: [
  {
    vertices: [
      [6.48,-7.637,-0.55],
      [-9.079,-4.24,-0.55],
      [-6.492,7.649,-0.55],
      [9.07,4.262,-0.55],
      [-9.079,-4.24,11.369],
      [6.48,-7.637,11.4],
      [9.07,4.262,11.389],
      [-6.492,7.649,11.358],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.08,-4.244],[6.48,-7.641]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.65,0.72],[3.84,5.45,0.65],[6.46,8.07,0.65],[9.08,10.69,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.33,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "le-mairekade-5062-amsterdam",
  name: "Le Mairekade 50–62",
  description: "De gevel aan de waterzijde is circa 15,93 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-22_07-40-29_00130/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
