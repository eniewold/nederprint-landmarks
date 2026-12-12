// Stettineiland 79 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249555",
  origin: [120488.46,489761.34],
  groundHeight: 42.771,
  groundSamplePoints: [[-5.186,-0.581],[2.527,2.117]],
  groundNapM: -0.219,
  parts: [
  {
    vertices: [
      [-5.193,3.171,-0.55],
      [-2.205,5.674,-0.55],
      [5.186,-3.165,-0.55],
      [2.201,-5.67,-0.55],
      [0.434,-3.558,-0.55],
      [3.352,-0.972,-0.55],
      [0.315,2.661,-0.55],
      [-2.685,0.172,-0.55],
      [-2.205,5.674,11.28],
      [-5.193,3.171,11.282],
      [-2.685,0.172,14.785],
      [0.315,2.661,14.799],
      [2.201,-5.67,7.952],
      [5.186,-3.165,8.094],
      [0.434,-3.558,10.419],
      [0.434,-3.558,7.859],
      [3.352,-0.972,7.997],
      [3.352,-0.972,10.546],
    ],
    faces: [
      [4,2,3],
      [5,4,7],
      [7,0,1],
      [7,6,5],
      [2,4,5],
      [6,7,1],
      [0,9,8],
      [8,1,0],
      [9,0,7],
      [7,10,9],
      [1,8,6],
      [11,6,8],
      [12,3,2],
      [2,13,12],
      [14,15,16],
      [16,17,14],
      [5,16,2],
      [13,2,16],
      [15,7,4],
      [15,14,10],
      [7,15,10],
      [6,11,16],
      [16,5,6],
      [17,16,11],
      [15,4,3],
      [3,12,15],
      [9,10,8],
      [11,8,10],
      [10,14,17],
      [17,11,10],
      [13,16,15],
      [15,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.204,5.671],[-5.193,3.169]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.75,0.72],[3.94,5.64,0.65],[6.65,8.36,0.65],[9.37,11.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.72,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-79-amsterdam",
  name: "Stettineiland 79",
  description: "De gevel aan de waterzijde is circa 3,9 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00959/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
