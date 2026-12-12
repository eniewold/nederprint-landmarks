// Polygoongracht 24 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012077777",
  origin: [128752.98,485321.03],
  groundHeight: 43.257,
  groundSamplePoints: [[-0.177,5.709],[5.695,0.542]],
  groundNapM: 0.267,
  parts: [
  {
    vertices: [
      [6.916,4.996,-0.55],
      [7.433,4.557,-0.55],
      [4.994,1.814,-0.55],
      [-3.576,-7.944,-0.55],
      [-7.415,-4.572,-0.55],
      [3.588,7.944,-0.55],
      [0.491,-3.314,-0.55],
      [-3.305,0.103,-0.55],
      [7.433,4.557,11.414],
      [6.916,4.996,11.419],
      [4.994,1.814,11.402],
      [3.588,7.944,11.45],
      [-3.305,0.103,11.417],
      [-3.305,0.103,5.5],
      [0.491,-3.314,5.478],
      [0.491,-3.314,11.38],
      [-7.415,-4.572,5.386],
      [-3.576,-7.944,5.365],
    ],
    faces: [
      [0,1,2],
      [4,6,3],
      [6,4,7],
      [2,5,0],
      [7,2,6],
      [5,2,7],
      [0,9,8],
      [8,1,0],
      [1,8,10],
      [10,2,1],
      [5,11,9],
      [9,0,5],
      [15,13,14],
      [13,15,12],
      [2,10,14],
      [14,6,2],
      [15,14,10],
      [13,5,7],
      [13,12,11],
      [5,13,11],
      [16,7,4],
      [7,16,13],
      [17,4,3],
      [4,17,16],
      [6,14,17],
      [17,3,6],
      [10,8,9],
      [12,15,10],
      [9,11,10],
      [12,10,11],
      [13,16,14],
      [17,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.434,4.56],[3.588,7.947]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.48,0.65],[6.49,8.11,0.65],[9.12,10.74,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.38,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-24-amsterdam",
  name: "Polygoongracht 24",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/13/TMX7316010203-000363/pano_0000_001707/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
