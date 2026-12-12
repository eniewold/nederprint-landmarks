// Prinseneiland 26 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240943",
  origin: [120935.9,488659.43],
  groundHeight: 43.213,
  groundSamplePoints: [[-6.707,-5.872],[-7.393,-5.214],[-6.021,-6.53],[-7.434,-6.63]],
  groundNapM: 0.223,
  parts: [
  {
    vertices: [
      [-4.401,-6.212,-0.55],
      [-7.144,-3.579,-0.55],
      [3.166,7.424,-0.55],
      [5.989,4.896,-0.55],
      [6.19,5.127,-0.55],
      [7.42,3.993,-0.55],
      [-3.64,-7.812,-0.55],
      [-4.825,-6.674,-0.55],
      [5.989,4.896,5.91],
      [3.166,7.424,5.965],
      [6.19,5.127,5.911],
      [7.42,3.993,5.886],
      [-3.64,-7.812,5.863],
      [-7.144,-3.579,5.944],
      [-4.401,-6.212,5.888],
      [-4.825,-6.674,5.887],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [0,6,7],
      [0,2,3],
      [0,5,6],
      [5,0,3],
      [2,9,8],
      [8,3,2],
      [8,4,3],
      [4,8,10],
      [4,10,11],
      [11,5,4],
      [5,11,12],
      [12,6,5],
      [14,1,0],
      [1,14,13],
      [13,2,1],
      [2,13,9],
      [12,7,6],
      [7,12,15],
      [15,0,7],
      [0,15,14],
      [9,13,14],
      [11,10,8],
      [15,12,14],
      [8,9,14],
      [12,11,14],
      [8,14,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.116,-3.61],[-3.234,-7.333]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.65,0.72],[3.84,5.2,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.84,
    sill: false,
    ledge: 3.17,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-26-amsterdam",
  name: "Prinseneiland 26",
  description: "De gevel aan de waterzijde is circa 5,38 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000226/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
