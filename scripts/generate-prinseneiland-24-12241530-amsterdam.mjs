// Prinseneiland 24 · pand 241530 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012241530",
  origin: [120931.66,488663.01],
  groundHeight: 43.25,
  groundSamplePoints: [[-6.28,-6.703],[-5.272,-7.655],[-7.288,-5.752],[-7.0,-7.467]],
  groundNapM: 0.26,
  parts: [
  {
    vertices: [
      [3.315,7.612,-0.55],
      [7.378,3.814,-0.55],
      [-3.022,-7.286,-0.55],
      [-7.299,-3.741,-0.55],
      [4.332,0.563,-0.55],
      [0.694,-3.319,-0.55],
      [-3.344,0.49,-0.55],
      [-0.163,3.893,-0.55],
      [7.378,3.814,5.162],
      [3.315,7.612,5.169],
      [4.332,0.563,5.963],
      [4.332,0.563,5.033],
      [-0.163,3.893,5.135],
      [-3.344,0.49,5.024],
      [-3.344,0.49,5.984],
      [-0.163,3.893,6.084],
      [-7.299,-3.741,6.106],
      [-3.022,-7.286,6.056],
      [0.694,-3.319,5.041],
      [0.694,-3.319,6.003],
    ],
    faces: [
      [0,1,4],
      [6,5,2],
      [2,3,6],
      [4,7,0],
      [7,4,5],
      [5,6,7],
      [0,9,8],
      [8,1,0],
      [1,8,11],
      [11,4,1],
      [10,11,8],
      [13,7,6],
      [13,14,12],
      [7,13,12],
      [12,0,7],
      [12,15,9],
      [0,12,9],
      [13,6,3],
      [3,16,13],
      [17,3,2],
      [3,17,16],
      [14,13,18],
      [18,19,14],
      [10,12,11],
      [12,10,15],
      [4,11,5],
      [18,5,11],
      [19,18,11],
      [5,18,2],
      [17,2,18],
      [8,9,10],
      [15,10,9],
      [12,14,19],
      [19,11,12],
      [13,16,17],
      [17,18,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.369,-3.819],[-3.337,-7.624]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.73,0.72],[3.92,5.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.0,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-24-12241530-amsterdam",
  name: "Prinseneiland 24 · pand 241530",
  description: "De gevel aan de waterzijde is circa 5,54 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000226/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
