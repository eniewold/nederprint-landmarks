// Pand bij Hollandiagracht (224442) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012224442",
  origin: [129330.21,484658.57],
  groundHeight: 43.397,
  groundSamplePoints: [[2.211,2.514],[2.554,2.212],[1.867,2.816]],
  groundNapM: 0.407,
  parts: [
  {
    vertices: [
      [0.632,2.106,-0.55],
      [2.006,0.896,-0.55],
      [-0.634,-2.106,-0.55],
      [-2.009,-0.899,-0.55],
      [-0.634,-2.106,4.667],
      [2.006,0.896,4.649],
      [-2.009,-0.899,4.647],
      [0.632,2.106,4.629],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [6,3,2],
      [2,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.006,0.896],[0.632,2.105]],
    margin: 0.15,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.96,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-hollandiagracht-224442-amsterdam",
  name: "Pand bij Hollandiagracht (224442)",
  description: "De gevel aan de waterzijde is circa 1,83 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04530/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
