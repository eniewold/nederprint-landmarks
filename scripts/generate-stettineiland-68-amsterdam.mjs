// Stettineiland 68 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247647",
  origin: [120475.09,489722.13],
  groundHeight: 42.634,
  groundSamplePoints: [[3.468,2.896],[-3.464,-2.902]],
  groundNapM: -0.356,
  parts: [
  {
    vertices: [
      [5.311,-3.046,-0.55],
      [2.061,-5.764,-0.55],
      [-5.309,3.046,-0.55],
      [-2.057,5.765,-0.55],
      [-0.449,3.842,-0.55],
      [-3.692,1.115,-0.55],
      [2.674,0.109,-0.55],
      [-0.552,-2.639,-0.55],
      [-2.057,5.765,8.115],
      [-5.309,3.046,8.175],
      [-0.449,3.842,8.004],
      [-3.692,1.115,8.064],
      [-0.449,3.842,10.507],
      [-3.692,1.115,10.515],
      [2.674,0.109,14.837],
      [2.061,-5.764,11.15],
      [5.311,-3.046,11.171],
      [-0.552,-2.639,14.843],
      [-0.552,-2.639,14.87],
      [2.674,0.109,14.898],
      [0.438,-1.796,14.86],
    ],
    faces: [
      [2,3,4],
      [7,6,0],
      [0,1,7],
      [5,2,4],
      [5,6,7],
      [6,5,4],
      [2,9,8],
      [8,3,2],
      [3,8,10],
      [10,4,3],
      [11,2,5],
      [2,11,9],
      [11,13,12],
      [12,10,11],
      [10,12,14],
      [6,4,10],
      [10,14,6],
      [15,1,0],
      [0,16,15],
      [15,7,1],
      [7,15,17],
      [11,5,7],
      [17,18,13],
      [17,11,7],
      [11,17,13],
      [14,20,19],
      [18,17,20],
      [14,19,16],
      [0,6,16],
      [14,16,6],
      [8,9,10],
      [11,10,9],
      [12,13,20],
      [20,14,12],
      [18,20,13],
      [17,15,20],
      [16,19,20],
      [16,20,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.062,-5.767],[5.312,-3.048]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.72,0.72],[3.91,5.58,0.65],[6.59,8.27,0.65],[9.28,10.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.59,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-68-amsterdam",
  name: "Stettineiland 68",
  description: "De gevel aan de waterzijde is circa 4,24 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00971/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
