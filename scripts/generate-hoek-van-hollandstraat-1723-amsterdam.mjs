// Hoek van Hollandstraat 17–23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012136425",
  origin: [118056.56,484583.13],
  groundHeight: 43.985,
  groundSamplePoints: [[6.925,0.019],[6.914,3.799],[6.935,-3.761],[7.974,0.022]],
  groundNapM: 0.995,
  parts: [
  {
    vertices: [
      [-5.455,-0.619,-0.55],
      [-5.206,7.532,-0.55],
      [5.554,7.561,-0.55],
      [5.597,-7.559,-0.55],
      [-5.548,-7.589,-0.55],
      [-5.548,-7.374,-0.55],
      [-5.315,-7.377,-0.55],
      [0.062,7.546,-0.55],
      [0.102,-7.574,-0.55],
      [0.102,-7.574,16.036],
      [5.597,-7.559,12.001],
      [-5.548,-7.374,12.005],
      [-5.548,-7.589,12.005],
      [-5.315,-7.377,12.171],
      [5.554,7.561,12.001],
      [0.062,7.546,16.034],
      [-5.206,7.532,12.276],
      [-5.455,-0.619,12.084],
    ],
    faces: [
      [0,1,7],
      [8,2,3],
      [6,8,4],
      [4,5,6],
      [2,8,7],
      [0,8,6],
      [7,8,0],
      [10,8,3],
      [8,10,9],
      [11,5,4],
      [4,12,11],
      [5,11,6],
      [13,6,11],
      [12,4,8],
      [8,9,12],
      [14,10,2],
      [3,2,10],
      [7,15,14],
      [14,2,7],
      [1,16,7],
      [15,7,16],
      [17,0,6],
      [6,13,17],
      [17,1,0],
      [1,17,16],
      [10,14,9],
      [15,9,14],
      [13,9,17],
      [11,12,13],
      [16,17,15],
      [9,13,12],
      [15,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.596,-7.545],[5.553,7.575]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.91,0.72],[4.1,5.96,0.65],[6.97,8.84,0.65],[9.85,11.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.35,
    sill: false,
    ledge: 3.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoek-van-hollandstraat-1723-amsterdam",
  name: "Hoek van Hollandstraat 17–23",
  description: "De gevel aan de waterzijde is circa 15,12 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/05/06/TMX7316010203-001691/pano_0001_003010/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
