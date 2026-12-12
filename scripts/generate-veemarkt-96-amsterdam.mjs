// Veemarkt 96 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012099953",
  origin: [124405.73,486723.69],
  groundHeight: 44.257,
  groundSamplePoints: [[0.035,-7.361],[1.919,-7.352],[-1.85,-7.37],[0.039,-8.411]],
  groundNapM: 1.267,
  parts: [
  {
    vertices: [
      [-3.796,5.998,-0.55],
      [3.743,6.033,-0.55],
      [3.797,-5.984,-0.55],
      [-3.742,-6.019,-0.55],
      [2.824,6.028,-0.55],
      [3.767,0.736,-0.55],
      [3.743,6.033,6.56],
      [2.824,6.028,4.336],
      [2.824,6.028,6.259],
      [3.767,0.736,6.502],
      [3.767,0.736,4.385],
      [-0.373,0.971,5.148],
      [-0.373,0.971,4.385],
      [3.797,-5.984,4.447],
      [-3.796,5.998,4.34],
      [-3.742,-6.019,4.452],
      [-0.403,1.693,5.147],
      [-0.403,1.693,4.378],
      [-2.007,3.631,4.361],
      [-2.007,3.631,4.646],
    ],
    faces: [
      [4,1,5],
      [5,2,3],
      [5,0,4],
      [0,5,3],
      [7,8,6],
      [1,4,7],
      [7,6,1],
      [1,6,10],
      [10,5,1],
      [9,10,6],
      [11,12,10],
      [10,9,11],
      [5,10,2],
      [13,2,10],
      [14,0,3],
      [3,15,14],
      [13,3,2],
      [3,13,15],
      [0,14,7],
      [7,4,0],
      [16,17,12],
      [12,11,16],
      [18,19,7],
      [8,7,19],
      [19,18,17],
      [17,16,19],
      [6,8,9],
      [11,9,16],
      [19,16,8],
      [16,9,8],
      [13,10,12],
      [14,15,18],
      [18,7,14],
      [12,17,18],
      [13,12,15],
      [12,18,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.741,-6.028],[3.798,-5.994]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.77,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.41,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-96-amsterdam",
  name: "Veemarkt 96",
  description: "De gevel aan de waterzijde is circa 7,54 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000226/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
