// Bloemstraat 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172776",
  origin: [120639.23,487523.86],
  groundHeight: 43.404,
  groundSamplePoints: [[1.421,-3.854],[2.281,-3.542],[0.561,-4.166],[1.78,-4.841]],
  groundNapM: 0.414,
  parts: [
  {
    vertices: [
      [2.683,-1.952,-0.55],
      [-0.757,-3.201,-0.55],
      [-2.673,1.962,-0.55],
      [0.765,3.236,-0.55],
      [-0.757,-3.201,12.175],
      [2.683,-1.952,12.34],
      [0.765,3.236,12.287],
      [-2.673,1.962,12.122],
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
    line: [[-0.759,-3.209],[2.681,-1.961]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.86,0.72],[4.05,5.87,0.65],[6.88,8.7,0.65],[9.71,11.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.17,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-2-amsterdam",
  name: "Bloemstraat 2",
  description: "De gevel aan de waterzijde is circa 3,66 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01176/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
