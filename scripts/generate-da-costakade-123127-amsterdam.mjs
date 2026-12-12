// Da Costakade 123–127 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012073508",
  origin: [120001.73,486884.42],
  groundHeight: 44.081,
  groundSamplePoints: [[-6.554,-2.724],[-7.753,0.162],[-5.356,-5.61],[-7.524,-3.126]],
  groundNapM: 1.091,
  parts: [
  {
    vertices: [
      [-7.703,3.577,-0.55],
      [2.918,7.986,-0.55],
      [7.711,-3.557,-0.55],
      [-2.91,-7.966,-0.55],
      [6.183,-4.191,-0.55],
      [1.341,7.333,-0.55],
      [1.341,7.333,13.828],
      [1.341,7.333,13.406],
      [-7.703,3.577,13.81],
      [2.918,7.986,13.412],
      [2.66,3.994,13.827],
      [2.66,3.994,13.418],
      [7.711,-3.557,13.456],
      [-2.91,-7.966,13.808],
      [6.183,-4.191,13.45],
      [6.183,-4.191,13.825],
      [4.665,-1.084,13.437],
      [4.665,-1.084,13.826],
      [3.553,1.731,13.826],
      [3.553,1.731,13.427],
      [3.491,2.236,13.425],
      [3.491,2.236,13.827],
    ],
    faces: [
      [5,4,3],
      [3,0,5],
      [4,1,2],
      [1,4,5],
      [0,8,7],
      [7,5,0],
      [6,7,8],
      [5,7,1],
      [9,1,7],
      [7,6,11],
      [10,11,6],
      [1,9,2],
      [12,2,9],
      [13,0,3],
      [0,13,8],
      [14,3,4],
      [14,15,13],
      [3,14,13],
      [16,17,14],
      [15,14,17],
      [14,4,2],
      [2,12,14],
      [20,21,19],
      [18,19,21],
      [11,10,20],
      [21,20,10],
      [19,18,16],
      [17,16,18],
      [13,15,17],
      [6,8,10],
      [18,21,10],
      [13,17,18],
      [10,8,18],
      [13,18,8],
      [7,11,9],
      [12,9,20],
      [16,14,12],
      [20,19,12],
      [11,20,9],
      [16,12,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.704,3.566],[-2.911,-7.978]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.26,0.72],[4.45,6.67,0.65],[7.68,9.9,0.65],[10.91,13.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.77,
    sill: false,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-123127-amsterdam",
  name: "Da Costakade 123–127",
  description: "De gevel aan de waterzijde is circa 12,5 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00944/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
