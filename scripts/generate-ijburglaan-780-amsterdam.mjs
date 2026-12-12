// IJburglaan 780 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012119383",
  origin: [128188.69,485387.71],
  groundHeight: 44.25,
  groundSamplePoints: [[-4.603,-5.248],[-5.641,-4.335],[-3.566,-6.161],[-5.297,-6.036]],
  groundNapM: 1.26,
  parts: [
  {
    vertices: [
      [-1.635,-6.065,-0.55],
      [-5.787,-2.412,-0.55],
      [1.642,6.054,-0.55],
      [5.797,2.406,-0.55],
      [1.436,-2.564,-0.55],
      [-2.643,1.17,-0.55],
      [-2.643,1.17,16.338],
      [-2.643,1.17,10.48],
      [1.436,-2.564,10.503],
      [1.436,-2.564,16.304],
      [5.797,2.406,16.345],
      [1.642,6.054,16.378],
      [-5.787,-2.412,10.507],
      [-1.635,-6.065,10.53],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [9,7,8],
      [7,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,10],
      [10,3,2],
      [7,5,1],
      [1,12,7],
      [12,1,0],
      [0,13,12],
      [4,8,0],
      [13,0,8],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.787,-2.408],[-1.636,-6.061]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.28,0.72],[4.47,6.64,0.65],[7.65,9.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.47,
    sill: false,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-780-amsterdam",
  name: "IJburglaan 780",
  description: "De gevel aan de waterzijde is circa 5,53 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000493/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
