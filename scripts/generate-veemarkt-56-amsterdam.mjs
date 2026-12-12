// Veemarkt 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012127606",
  origin: [124247.34,486722.84],
  groundHeight: 43.77,
  groundSamplePoints: [[0.04,-7.348],[1.913,-7.339],[-1.832,-7.358],[0.046,-8.398]],
  groundNapM: 0.78,
  parts: [
  {
    vertices: [
      [3.777,-5.969,-0.55],
      [-3.711,-6.007,-0.55],
      [-3.773,5.999,-0.55],
      [3.716,6.036,-0.55],
      [-3.746,0.746,-0.55],
      [0.109,6.018,-0.55],
      [0.109,6.018,6.084],
      [0.109,6.018,4.825],
      [-3.773,5.999,7.106],
      [3.716,6.036,4.821],
      [-3.746,0.746,4.881],
      [-3.746,0.746,7.114],
      [-0.505,0.621,4.879],
      [-0.505,0.621,6.26],
      [3.777,-5.969,4.939],
      [-3.711,-6.007,4.948],
    ],
    faces: [
      [0,1,4],
      [4,2,5],
      [4,3,0],
      [3,4,5],
      [2,8,7],
      [7,5,2],
      [6,7,8],
      [5,7,9],
      [9,3,5],
      [10,2,4],
      [10,11,8],
      [2,10,8],
      [13,10,12],
      [10,13,11],
      [3,9,0],
      [14,0,9],
      [10,4,1],
      [1,15,10],
      [14,1,0],
      [1,14,15],
      [7,6,12],
      [13,12,6],
      [8,11,13],
      [13,6,8],
      [14,9,12],
      [10,15,12],
      [7,12,9],
      [14,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.711,-6.017],[3.778,-5.979]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.17,0.72],[3.16,4.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 4.9,
    sill: false,
    ledge: 2.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-56-amsterdam",
  name: "Veemarkt 56",
  description: "De gevel aan de waterzijde is circa 7,49 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000211/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
