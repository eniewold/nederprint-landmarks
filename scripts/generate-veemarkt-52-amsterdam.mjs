// Veemarkt 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012061760",
  origin: [124232.35,486722.77],
  groundHeight: 43.886,
  groundSamplePoints: [[0.042,-7.354],[1.916,-7.345],[-1.832,-7.364],[0.047,-8.404]],
  groundNapM: 0.896,
  parts: [
  {
    vertices: [
      [3.783,-5.976,-0.55],
      [-3.714,-6.013,-0.55],
      [-3.774,5.996,-0.55],
      [3.721,6.033,-0.55],
      [-0.237,6.013,-0.55],
      [-3.747,0.581,-0.55],
      [-0.562,0.561,6.156],
      [-0.562,0.561,4.763],
      [-0.237,6.013,4.711],
      [-0.237,6.013,6.054],
      [-3.774,5.996,6.987],
      [-3.747,0.581,4.765],
      [-3.747,0.581,6.997],
      [3.783,-5.976,4.82],
      [3.721,6.033,4.707],
      [-3.714,-6.013,4.828],
    ],
    faces: [
      [5,3,0],
      [0,1,5],
      [5,2,4],
      [3,5,4],
      [8,9,7],
      [6,7,9],
      [2,10,8],
      [8,4,2],
      [9,8,10],
      [11,2,5],
      [11,12,10],
      [2,11,10],
      [6,11,7],
      [11,6,12],
      [3,14,0],
      [13,0,14],
      [11,5,1],
      [1,15,11],
      [13,1,0],
      [1,13,15],
      [4,8,14],
      [14,3,4],
      [9,10,6],
      [12,6,10],
      [15,13,7],
      [7,11,15],
      [14,8,7],
      [14,7,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.713,-6.023],[3.783,-5.985]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.14,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.78,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-52-amsterdam",
  name: "Veemarkt 52",
  description: "De gevel aan de waterzijde is circa 7,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000209/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
