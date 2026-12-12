// Teldershof 76 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012238977",
  origin: [114994.8,488180.72],
  groundHeight: 42.663,
  groundSamplePoints: [[5.347,2.909],[4.349,0.077]],
  groundNapM: -0.327,
  parts: [
  {
    vertices: [
      [-3.108,5.569,-0.55],
      [2.899,5.682,-0.55],
      [3.108,-5.568,-0.55],
      [-2.898,-5.682,-0.55],
      [3.004,0.029,-0.55],
      [-3.002,-0.067,-0.55],
      [2.899,5.682,6.362],
      [-3.108,5.569,6.366],
      [-3.002,-0.067,7.928],
      [-2.898,-5.682,6.268],
      [3.108,-5.568,6.273],
      [3.004,0.029,7.929],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [9,3,2],
      [2,10,9],
      [4,11,10],
      [10,2,4],
      [1,6,4],
      [11,4,6],
      [9,10,11],
      [11,8,9],
      [7,8,6],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.895,5.677],[-3.112,5.564]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.96,0.72],[4.15,5.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.47,
    sill: false,
    ledge: 3.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "teldershof-76-amsterdam",
  name: "Teldershof 76",
  description: "De gevel aan de waterzijde is circa 6,01 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_04-06-15_01335/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
