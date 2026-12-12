// De Rijpgracht 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012131151",
  origin: [119216.04,487825.74],
  groundHeight: 43.604,
  groundSamplePoints: [[-1.424,6.479],[-2.939,6.146],[0.091,6.812],[-1.65,7.504]],
  groundNapM: 0.614,
  parts: [
  {
    vertices: [
      [4.164,-4.497,-0.55],
      [-1.896,-5.827,-0.55],
      [-4.164,4.486,-0.55],
      [1.896,5.82,-0.55],
      [2.5,3.068,-0.55],
      [3.593,-1.901,-0.55],
      [-2.687,-2.233,-0.55],
      [-3.555,1.715,-0.55],
      [-3.555,1.715,16.657],
      [-2.687,-2.233,12.251],
      [-2.687,-2.233,14.368],
      [3.593,-1.901,13.712],
      [3.593,-1.901,12.198],
      [2.5,3.068,16.591],
      [1.896,5.82,13.001],
      [-4.164,4.486,13.04],
      [-1.896,-5.827,12.098],
      [4.164,-4.497,12.087],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,6,7],
      [7,2,4],
      [6,5,1],
      [5,6,4],
      [9,7,6],
      [9,10,8],
      [7,9,8],
      [4,13,12],
      [12,5,4],
      [11,12,13],
      [11,9,12],
      [9,11,10],
      [2,15,14],
      [14,3,2],
      [3,14,4],
      [13,4,14],
      [17,1,0],
      [1,17,16],
      [5,12,17],
      [17,0,5],
      [15,2,7],
      [7,8,15],
      [16,6,1],
      [6,16,9],
      [13,8,10],
      [10,11,13],
      [13,14,8],
      [15,8,14],
      [17,12,16],
      [9,16,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.896,5.827],[-4.164,4.494]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.23,0.72],[4.42,6.6,0.65],[7.61,9.8,0.65],[10.81,13.0,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.64,
    sill: false,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-21-amsterdam",
  name: "De Rijpgracht 21",
  description: "De gevel aan de waterzijde is circa 6,2 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00753/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
