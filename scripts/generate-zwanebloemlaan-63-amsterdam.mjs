// Zwanebloemlaan 63 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012106452",
  origin: [128217.09,485275.25],
  groundHeight: 43.455,
  groundSamplePoints: [[6.305,7.179],[7.517,6.111],[5.092,8.247],[6.999,7.967]],
  groundNapM: 0.465,
  parts: [
  {
    vertices: [
      [7.838,4.026,-0.55],
      [-2.979,-8.306,-0.55],
      [-7.832,-4.041,-0.55],
      [2.987,8.298,-0.55],
      [0.925,5.945,-0.55],
      [-4.634,-6.852,-0.55],
      [5.828,1.735,-0.55],
      [7.838,4.026,4.578],
      [2.987,8.298,4.494],
      [0.925,5.945,4.381],
      [4.146,3.18,10.364],
      [4.146,3.18,7.19],
      [4.146,3.18,4.438],
      [0.925,5.945,10.404],
      [-4.634,-6.852,7.219],
      [-2.979,-8.306,7.425],
      [-4.634,-6.852,10.426],
      [5.828,1.735,4.468],
      [5.828,1.735,7.396],
      [-7.832,-4.041,10.467],
    ],
    faces: [
      [4,5,2],
      [6,3,0],
      [5,6,1],
      [3,6,4],
      [5,4,6],
      [3,8,0],
      [7,0,8],
      [9,3,4],
      [3,9,8],
      [9,13,11],
      [11,12,9],
      [10,11,13],
      [14,5,1],
      [1,15,14],
      [11,10,14],
      [16,14,10],
      [17,18,15],
      [1,6,17],
      [17,15,1],
      [14,2,5],
      [14,16,19],
      [2,14,19],
      [9,4,2],
      [9,19,13],
      [19,9,2],
      [0,7,17],
      [17,6,0],
      [12,11,17],
      [18,17,11],
      [16,10,13],
      [13,19,16],
      [14,15,11],
      [18,11,15],
      [8,9,12],
      [17,7,12],
      [8,12,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.838,4.03],[2.987,8.301]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.82,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.46,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-63-amsterdam",
  name: "Zwanebloemlaan 63",
  description: "De gevel aan de waterzijde is circa 6,46 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000080/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
