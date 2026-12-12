// Tuinderijlaan 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012250481",
  origin: [121904.91,490910.57],
  groundHeight: 45.347,
  groundSamplePoints: [[-3.86,-4.929],[-4.924,-4.098],[-2.796,-5.76],[-4.506,-5.757]],
  groundNapM: 2.357,
  parts: [
  {
    vertices: [
      [5.167,2.245,-0.55],
      [-0.9,-5.512,-0.55],
      [-5.156,-2.187,-0.55],
      [0.889,5.538,-0.55],
      [-0.9,-5.512,9.575],
      [5.167,2.245,9.544],
      [0.889,5.538,9.506],
      [-5.156,-2.187,9.537],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-5.157,-2.203],[-0.901,-5.527]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.95,0.72],[4.14,6.0,0.65],[7.01,8.86,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.5,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinderijlaan-3-amsterdam",
  name: "Tuinderijlaan 3",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01538/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
