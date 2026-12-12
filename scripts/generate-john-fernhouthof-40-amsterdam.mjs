// John Fernhouthof 40 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246397",
  origin: [128471.31,485639.02],
  groundHeight: 43.871,
  groundSamplePoints: [[-4.259,-4.848],[-3.189,-5.789],[-5.33,-3.908],[-4.952,-5.637]],
  groundNapM: 0.881,
  parts: [
  {
    vertices: [
      [-1.227,-5.718,-0.55],
      [-5.509,-1.957,-0.55],
      [1.222,5.709,-0.55],
      [5.505,1.947,-0.55],
      [1.194,-2.962,-0.55],
      [-3.043,0.852,-0.55],
      [-3.043,0.852,9.668],
      [-3.043,0.852,6.639],
      [1.194,-2.962,6.786],
      [1.194,-2.962,9.697],
      [-5.509,-1.957,6.727],
      [1.222,5.709,9.627],
      [5.505,1.947,9.656],
      [-1.227,-5.718,6.873],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [6,7,8],
      [8,9,6],
      [7,5,1],
      [1,10,7],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [2,11,3],
      [12,3,11],
      [10,1,0],
      [0,13,10],
      [4,8,0],
      [13,0,8],
      [6,9,12],
      [12,11,6],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.51,-1.953],[-1.227,-5.715]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.08,0.72],[4.27,6.07,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.71,
    sill: false,
    ledge: 3.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-40-amsterdam",
  name: "John Fernhouthof 40",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000570/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
