// Looiersgracht 11–13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173844",
  origin: [120592.45,486857.62],
  groundHeight: 43.929,
  groundSamplePoints: [[-2.089,4.003],[-3.444,3.303],[-0.735,4.703],[-2.571,4.936]],
  groundNapM: 0.939,
  parts: [
  {
    vertices: [
      [4.164,-1.389,-0.55],
      [-1.224,-4.243,-0.55],
      [-4.177,1.39,-0.55],
      [1.239,4.189,-0.55],
      [2.616,1.564,-0.55],
      [-2.929,-0.992,-0.55],
      [2.616,1.564,16.118],
      [2.616,1.564,15.964],
      [-2.929,-0.992,15.422],
      [-2.929,-0.992,16.558],
      [-1.224,-4.243,10.923],
      [-4.177,1.39,11.008],
      [1.239,4.189,11.095],
      [4.164,-1.389,11.001],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [8,9,7],
      [6,7,9],
      [10,5,1],
      [8,10,9],
      [5,10,8],
      [11,2,5],
      [5,8,11],
      [3,12,4],
      [7,4,12],
      [2,11,3],
      [12,3,11],
      [10,1,0],
      [0,13,10],
      [7,6,13],
      [0,4,13],
      [7,13,4],
      [8,7,12],
      [12,11,8],
      [10,6,9],
      [6,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.239,4.204],[-4.178,1.404]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.7,0.65],[6.71,8.45,0.65],[9.46,11.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.83,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "looiersgracht-1113-amsterdam",
  name: "Looiersgracht 11–13",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00112/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
