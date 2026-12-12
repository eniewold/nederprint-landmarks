// Jacob van Lennepkade 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152842",
  origin: [120165.58,486573.79],
  groundHeight: 43.409,
  groundSamplePoints: [[-3.572,7.613],[-4.928,6.978],[-2.217,8.247],[-4.018,8.563]],
  groundNapM: 0.419,
  parts: [
  {
    vertices: [
      [-5.709,5.118,-0.55],
      [-0.287,7.658,-0.55],
      [5.821,-5.868,-0.55],
      [2.771,-7.193,-0.55],
      [2.061,-5.784,-0.55],
      [-0.24,-6.843,-0.55],
      [2.629,1.2,-0.55],
      [-2.838,-1.16,-0.55],
      [-0.287,7.658,15.332],
      [-5.709,5.118,15.372],
      [-2.838,-1.16,16.719],
      [5.821,-5.868,15.317],
      [2.629,1.2,16.714],
      [2.061,-5.784,15.602],
      [2.771,-7.193,15.318],
      [-0.24,-6.843,15.593],
    ],
    faces: [
      [7,1,6],
      [4,2,3],
      [4,5,7],
      [1,7,0],
      [2,4,6],
      [4,7,6],
      [0,9,8],
      [8,1,0],
      [9,0,7],
      [7,10,9],
      [6,12,11],
      [11,2,6],
      [14,4,3],
      [4,14,13],
      [11,3,2],
      [3,11,14],
      [15,7,5],
      [7,15,10],
      [15,5,4],
      [4,13,15],
      [1,8,6],
      [12,6,8],
      [14,11,13],
      [10,15,13],
      [12,13,11],
      [12,10,13],
      [9,10,8],
      [12,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.289,7.66],[-5.71,5.12]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.34,0.72],[4.42,6.33,0.58],[7.23,9.14,0.58],[10.04,11.95,0.58],[12.85,14.76,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.4,
    sill: true,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-25-amsterdam",
  name: "Jacob van Lennepkade 25",
  description: "De gevel aan de waterzijde is circa 5,99 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01462/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
