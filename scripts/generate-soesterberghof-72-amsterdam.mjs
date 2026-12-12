// Soesterberghof 72 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012142254",
  origin: [127260.83,478626.38],
  groundHeight: 41.673,
  groundSamplePoints: [[-0.358,-6.62],[-1.454,-6.561],[0.738,-6.678],[-0.413,-7.668]],
  groundNapM: -1.317,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.913,5.393,-0.55],
      [2.472,5.157,-0.55],
      [1.907,-5.389,-0.55],
      [-2.478,-5.155,-0.55],
      [2.472,5.157,11.365],
      [2.0,-3.647,-0.55],
      [-2.415,-3.981,-0.55],
      [2.0,-3.647,11.371],
      [2.0,-3.647,8.579],
      [0.814,-3.736,11.367],
      [0.814,-3.736,8.565],
      [-1.913,5.393,11.349],
      [-2.415,-3.981,8.527],
      [-2.478,-5.155,8.387],
      [1.907,-5.389,8.372],
      [-0.695,-3.851,11.362],
      [-0.695,-3.851,8.547],
      [0.142,-4.288,8.498],
      [0.142,-4.288,11.365],
      [-2.415,-3.981,11.356],
    ],
    faces: [
      [6,2,3],
      [5,0,1],
      [2,6,5],
      [0,5,6],
      [1,4,8],
      [8,5,1],
      [7,8,4],
      [9,10,8],
      [8,7,9],
      [0,11,1],
      [4,1,11],
      [13,6,3],
      [6,13,12],
      [14,3,2],
      [3,14,13],
      [18,16,17],
      [16,18,15],
      [18,17,10],
      [10,9,18],
      [12,0,6],
      [12,19,11],
      [0,12,11],
      [5,8,14],
      [14,2,5],
      [19,12,16],
      [16,15,19],
      [4,11,9],
      [9,7,4],
      [15,18,9],
      [19,15,11],
      [15,9,11],
      [8,10,14],
      [12,13,16],
      [17,16,13],
      [17,14,10],
      [14,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.478,-5.155],[1.906,-5.388]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.59,0.72],[3.78,5.26,0.65],[6.27,7.76,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.4,
    sill: false,
    ledge: 3.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "soesterberghof-72-amsterdam",
  name: "Soesterberghof 72",
  description: "De gevel aan de waterzijde is circa 4,39 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_00792/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
