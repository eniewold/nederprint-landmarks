// Zwanenburgwal 252–258 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178631",
  origin: [121705.34,486793.75],
  groundHeight: 43.888,
  groundSamplePoints: [[5.398,-3.915],[6.27,-2.676],[4.525,-5.153],[6.256,-4.519]],
  groundNapM: 0.898,
  parts: [
  {
    vertices: [
      [2.55,-5.626,-0.55],
      [-5.986,0.96,-0.55],
      [-2.951,5.423,-0.55],
      [-1.768,4.745,-0.55],
      [6.041,-0.673,-0.55],
      [-5.986,0.96,15.207],
      [2.55,-5.626,15.132],
      [-2.951,5.423,15.152],
      [-1.768,4.745,15.141],
      [6.041,-0.673,15.07],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [6,1,0],
      [1,6,5],
      [7,2,1],
      [1,5,7],
      [2,7,8],
      [8,3,2],
      [4,9,0],
      [6,0,9],
      [3,8,9],
      [9,4,3],
      [5,6,8],
      [8,7,5],
      [9,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.549,-5.614],[6.039,-0.66]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.85,0.72],[4.04,5.87,0.65],[6.88,8.72,0.65],[9.73,11.56,0.65],[12.57,14.41,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.05,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanenburgwal-252258-amsterdam",
  name: "Zwanenburgwal 252–258",
  description: "De gevel aan de waterzijde is circa 6,06 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03732/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
