// Nannie van Wehlstraat 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012119698",
  origin: [115714.84,488198.98],
  groundHeight: 41.881,
  groundSamplePoints: [[-4.896,-0.532],[-4.933,1.468],[-4.859,-2.531],[-5.946,-0.551]],
  groundNapM: -1.109,
  parts: [
  {
    vertices: [
      [-3.622,3.491,-0.55],
      [4.613,3.645,-0.55],
      [4.693,-0.43,-0.55],
      [1.694,-0.49,-0.55],
      [1.771,-4.409,-0.55],
      [-3.474,-4.507,-0.55],
      [4.144,-0.441,-0.55],
      [1.389,3.584,-0.55],
      [1.694,-0.49,5.96],
      [4.144,-0.441,3.292],
      [4.144,-0.441,5.934],
      [1.771,-4.409,5.974],
      [4.613,3.645,3.213],
      [1.389,3.584,3.28],
      [4.693,-0.43,3.281],
      [1.389,3.584,5.948],
      [-3.622,3.491,6.001],
      [-3.474,-4.507,6.029],
      [1.419,-0.333,5.962],
      [1.419,-0.333,3.346],
      [4.149,-0.209,5.933],
      [4.149,-0.209,3.288],
    ],
    faces: [
      [3,4,5],
      [3,0,7],
      [6,1,2],
      [7,6,3],
      [0,3,5],
      [6,7,1],
      [9,3,6],
      [9,10,8],
      [3,9,8],
      [3,8,4],
      [11,4,8],
      [7,13,12],
      [12,1,7],
      [1,12,2],
      [14,2,12],
      [0,16,13],
      [13,7,0],
      [15,13,16],
      [16,0,5],
      [5,17,16],
      [11,5,4],
      [5,11,17],
      [13,15,19],
      [18,19,15],
      [19,18,20],
      [20,21,19],
      [21,20,9],
      [10,9,20],
      [14,6,2],
      [6,14,9],
      [17,11,18],
      [15,16,18],
      [10,20,8],
      [17,18,16],
      [18,8,20],
      [8,18,11],
      [13,19,21],
      [14,12,21],
      [21,9,14],
      [13,21,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.62,3.492],[-3.472,-4.506]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.71,0.72],[3.9,5.32,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.96,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "nannie-van-wehlstraat-12-amsterdam",
  name: "Nannie van Wehlstraat 12",
  description: "De gevel aan de waterzijde is circa 8,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/30/TMX7316010203-002654/pano_0010_000064/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
