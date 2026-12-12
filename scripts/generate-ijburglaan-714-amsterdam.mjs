// IJburglaan 714 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012142906",
  origin: [128100.07,485466.71],
  groundHeight: 46.36,
  groundSamplePoints: [[-4.036,-4.588],[-2.982,-5.515],[-5.091,-3.662],[-4.729,-5.377]],
  groundNapM: 3.37,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.027,5.425,-0.55],
      [5.247,1.718,-0.55],
      [-1.035,-5.43,-0.55],
      [-5.254,-1.725,-0.55],
      [-3.283,0.519,-0.55],
      [1.186,-2.903,-0.55],
      [1.027,5.425,12.428],
      [-3.283,0.519,9.488],
      [-3.283,0.519,12.308],
      [1.186,-2.903,9.514],
      [1.186,-2.903,12.311],
      [-5.254,-1.725,9.523],
      [5.247,1.718,12.425],
      [-1.035,-5.43,9.553],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [7,4,3],
      [3,11,7],
      [0,6,12],
      [12,1,0],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [11,3,2],
      [2,13,11],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.254,-1.721],[-1.036,-5.427]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.95,0.72],[4.14,5.99,0.65],[7.0,8.85,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.49,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-714-amsterdam",
  name: "IJburglaan 714",
  description: "De gevel aan de waterzijde is circa 5,61 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000505/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
