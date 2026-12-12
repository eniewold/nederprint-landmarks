// Egelantiersgracht 45 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172891",
  origin: [120629.0,487692.61],
  groundHeight: 43.724,
  groundSamplePoints: [[-1.946,5.638],[-2.971,5.273],[-0.921,6.002],[-2.298,6.627]],
  groundNapM: 0.734,
  parts: [
  {
    vertices: [
      [0.453,5.036,-0.55],
      [0.566,5.077,-0.55],
      [3.533,-3.554,-0.55],
      [-0.579,-5.073,-0.55],
      [-3.542,3.644,-0.55],
      [-0.298,4.796,-0.55],
      [-0.149,4.39,-0.55],
      [2.096,0.626,-0.55],
      [-0.579,-5.073,15.136],
      [3.533,-3.554,15.185],
      [2.096,0.626,13.326],
      [2.096,0.626,15.194],
      [-3.542,3.644,15.154],
      [0.901,1.525,15.187],
      [0.566,5.077,13.115],
      [-0.298,4.796,15.193],
      [-0.149,4.39,15.193],
      [0.453,5.036,13.389],
    ],
    faces: [
      [7,2,3],
      [6,4,5],
      [6,0,1],
      [4,7,3],
      [7,4,6],
      [7,6,1],
      [8,3,2],
      [2,9,8],
      [10,11,9],
      [2,7,10],
      [10,9,2],
      [8,4,3],
      [4,8,12],
      [10,13,11],
      [1,14,7],
      [10,7,14],
      [4,12,5],
      [15,5,12],
      [5,15,16],
      [16,6,5],
      [17,0,6],
      [6,16,17],
      [0,17,14],
      [14,1,0],
      [9,11,8],
      [12,8,13],
      [16,15,12],
      [13,8,11],
      [13,16,12],
      [13,10,17],
      [17,16,13],
      [14,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.556,5.094],[-3.544,3.637]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.86,0.72],[4.05,5.9,0.65],[6.91,8.75,0.65],[9.76,11.61,0.65],[12.62,14.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.11,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-45-amsterdam",
  name: "Egelantiersgracht 45",
  description: "De gevel aan de waterzijde is circa 4,35 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01191/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
