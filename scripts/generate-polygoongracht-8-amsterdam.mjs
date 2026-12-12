// Polygoongracht 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012107065",
  origin: [128722.27,485348.01],
  groundHeight: 43.293,
  groundSamplePoints: [[5.689,0.543],[-0.18,5.704]],
  groundNapM: 0.303,
  parts: [
  {
    vertices: [
      [-7.42,-4.579,-0.55],
      [3.584,7.939,-0.55],
      [7.428,4.559,-0.55],
      [4.986,1.801,-0.55],
      [-3.58,-7.952,-0.55],
      [-3.484,-0.103,-0.55],
      [0.344,-3.483,-0.55],
      [7.428,4.559,11.498],
      [3.584,7.939,11.481],
      [4.986,1.801,11.493],
      [-3.484,-0.103,11.465],
      [-3.484,-0.103,8.459],
      [0.344,-3.483,8.475],
      [0.344,-3.483,11.483],
      [-7.42,-4.579,8.272],
      [-3.58,-7.952,8.289],
    ],
    faces: [
      [3,1,2],
      [6,4,0],
      [1,3,5],
      [5,6,0],
      [6,5,3],
      [1,8,2],
      [7,2,8],
      [2,7,9],
      [9,3,2],
      [10,11,12],
      [12,13,10],
      [3,9,12],
      [12,6,3],
      [13,12,9],
      [11,1,5],
      [11,10,8],
      [1,11,8],
      [14,0,4],
      [4,15,14],
      [6,12,15],
      [15,4,6],
      [14,5,0],
      [5,14,11],
      [9,7,8],
      [10,13,9],
      [9,8,10],
      [15,12,14],
      [11,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.428,4.562],[3.585,7.942]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.68,0.72],[3.87,5.51,0.65],[6.52,8.16,0.65],[9.17,10.8,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.44,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-8-amsterdam",
  name: "Polygoongracht 8",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000608/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
