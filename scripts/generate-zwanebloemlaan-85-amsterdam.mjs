// Zwanebloemlaan 85 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159111",
  origin: [128332.65,485173.8],
  groundHeight: 43.268,
  groundSamplePoints: [[5.704,6.481],[4.517,7.522],[6.89,5.44],[6.396,7.27]],
  groundNapM: 0.278,
  parts: [
  {
    vertices: [
      [-7.202,-3.372,-0.55],
      [2.441,7.545,-0.55],
      [7.187,3.38,-0.55],
      [5.933,1.936,-0.55],
      [-2.428,-7.546,-0.55],
      [-2.607,-7.389,-0.55],
      [-6.982,-3.564,-0.55],
      [7.187,3.38,9.825],
      [2.441,7.545,9.886],
      [5.933,1.936,9.824],
      [-7.202,-3.372,9.882],
      [-6.982,-3.564,9.879],
      [-6.982,-3.564,6.625],
      [-3.098,-4.705,6.696],
      [-3.098,-4.705,9.844],
      [-2.607,-7.389,9.822],
      [-2.607,-7.389,6.625],
      [-2.428,-7.546,9.82],
      [-1.698,-6.395,6.681],
      [-1.698,-6.395,9.822],
    ],
    faces: [
      [3,4,5],
      [6,0,1],
      [1,2,3],
      [3,5,6],
      [6,1,3],
      [1,8,7],
      [7,2,1],
      [2,7,9],
      [9,3,2],
      [10,1,0],
      [1,10,8],
      [11,12,13],
      [13,14,11],
      [12,0,6],
      [12,11,10],
      [0,12,10],
      [16,5,4],
      [16,17,15],
      [17,16,4],
      [12,6,5],
      [5,16,12],
      [19,13,18],
      [13,19,14],
      [15,18,16],
      [18,15,19],
      [3,9,17],
      [17,4,3],
      [13,12,16],
      [16,18,13],
      [19,15,17],
      [10,11,14],
      [7,8,9],
      [17,9,19],
      [10,14,8],
      [19,9,14],
      [14,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.186,3.384],[2.44,7.549]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.05,0.72],[4.24,6.19,0.65],[7.2,9.16,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.8,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-85-amsterdam",
  name: "Zwanebloemlaan 85",
  description: "De gevel aan de waterzijde is circa 6,31 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000095/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
