// Teldershof 78 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012238978",
  origin: [114988.78,488180.6],
  groundHeight: 42.689,
  groundSamplePoints: [[-4.415,2.733],[-5.465,2.713]],
  groundNapM: -0.301,
  parts: [
  {
    vertices: [
      [-3.114,5.575,-0.55],
      [2.912,5.689,-0.55],
      [3.122,-5.562,-0.55],
      [-2.904,-5.676,-0.55],
      [-3.006,-0.201,-0.55],
      [3.02,-0.076,-0.55],
      [-3.114,5.575,6.353],
      [-3.006,-0.201,7.925],
      [3.122,-5.562,6.283],
      [3.02,-0.076,7.924],
      [2.912,5.689,6.355],
      [-2.904,-5.676,6.287],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [0,6,1],
      [10,1,6],
      [1,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,7],
      [8,3,2],
      [3,8,11],
      [6,7,9],
      [9,10,6],
      [9,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.908,5.684],[-3.118,5.571]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.95,0.72],[4.14,5.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.46,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "teldershof-78-amsterdam",
  name: "Teldershof 78",
  description: "De gevel aan de waterzijde is circa 6,03 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_04-06-15_01336/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
