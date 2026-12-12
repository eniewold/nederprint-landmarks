// Nannie van Wehlstraat 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012120500",
  origin: [115715.01,488206.25],
  groundHeight: 41.759,
  groundSamplePoints: [[-5.214,0.196],[-5.251,2.196],[-5.177,-1.803],[-6.264,0.177]],
  groundNapM: -1.231,
  parts: [
  {
    vertices: [
      [-3.941,4.22,-0.55],
      [1.294,4.318,-0.55],
      [3.966,2.41,-0.55],
      [3.971,2.245,-0.55],
      [4.328,2.244,-0.55],
      [4.443,-3.625,-0.55],
      [-3.792,-3.779,-0.55],
      [1.353,2.359,-0.55],
      [1.498,-3.681,-0.55],
      [1.498,-3.681,6.066],
      [1.498,-3.681,3.371],
      [1.353,2.359,3.383],
      [1.353,2.359,6.069],
      [-3.792,-3.779,6.128],
      [3.966,2.41,3.411],
      [1.294,4.318,6.071],
      [-3.941,4.22,6.133],
      [3.971,2.245,3.41],
      [4.328,2.244,3.414],
      [4.443,-3.625,3.403],
    ],
    faces: [
      [0,1,7],
      [7,2,3],
      [3,4,5],
      [7,8,6],
      [6,0,7],
      [8,3,5],
      [3,8,7],
      [11,12,9],
      [9,10,11],
      [10,6,8],
      [10,9,13],
      [6,10,13],
      [7,11,2],
      [14,2,11],
      [1,15,11],
      [11,7,1],
      [12,11,15],
      [13,0,6],
      [0,13,16],
      [0,16,15],
      [15,1,0],
      [2,14,17],
      [17,3,2],
      [3,17,4],
      [18,4,17],
      [10,8,5],
      [5,19,10],
      [4,18,19],
      [19,5,4],
      [9,12,13],
      [16,13,12],
      [15,16,12],
      [11,10,17],
      [17,14,11],
      [19,18,17],
      [19,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.939,4.221],[-3.79,-3.778]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.77,0.72],[3.96,5.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.09,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "nannie-van-wehlstraat-14-amsterdam",
  name: "Nannie van Wehlstraat 14",
  description: "De gevel aan de waterzijde is circa 8,0 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/30/TMX7316010203-002654/pano_0010_000065/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
