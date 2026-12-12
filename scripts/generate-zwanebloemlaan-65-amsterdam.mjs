// Zwanebloemlaan 65 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152500",
  origin: [128251.5,485245.08],
  groundHeight: 43.739,
  groundSamplePoints: [[5.71,6.473],[4.523,7.518],[6.898,5.428],[6.404,7.261]],
  groundNapM: 0.749,
  parts: [
  {
    vertices: [
      [0.019,4.814,-0.55],
      [2.443,7.547,-0.55],
      [7.193,3.366,-0.55],
      [-2.417,-7.562,-0.55],
      [-7.134,-3.422,-0.55],
      [-7.022,-3.295,-0.55],
      [-7.079,-3.268,-0.55],
      [-1.134,-6.104,-0.55],
      [-1.134,-6.104,9.819],
      [-1.134,-6.104,6.644],
      [7.193,3.366,9.839],
      [2.443,7.547,9.9],
      [0.019,4.814,9.894],
      [-7.134,-3.422,6.627],
      [-2.417,-7.562,6.644],
      [-7.022,-3.295,6.627],
      [-7.079,-3.268,9.876],
      [-7.022,-3.295,9.876],
    ],
    faces: [
      [0,1,2],
      [5,7,3],
      [3,4,5],
      [5,6,0],
      [7,0,2],
      [7,5,0],
      [2,10,9],
      [9,7,2],
      [8,9,10],
      [12,1,0],
      [1,12,11],
      [1,11,10],
      [10,2,1],
      [13,4,3],
      [3,14,13],
      [4,15,5],
      [15,4,13],
      [16,0,6],
      [0,16,12],
      [7,9,14],
      [14,3,7],
      [8,15,9],
      [15,8,17],
      [15,6,5],
      [15,17,16],
      [6,15,16],
      [13,14,15],
      [9,15,14],
      [11,12,10],
      [8,10,12],
      [16,17,12],
      [17,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.193,3.369],[2.443,7.55]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.34,0.72],[4.53,6.48,0.65],[7.49,9.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.81,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-65-amsterdam",
  name: "Zwanebloemlaan 65",
  description: "De gevel aan de waterzijde is circa 6,33 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000084/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
