// IJburglaan 660 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012128203",
  origin: [128021.87,485535.08],
  groundHeight: 46.342,
  groundSamplePoints: [[-4.169,-4.796],[-3.136,-5.703],[-5.202,-3.888],[-4.862,-5.584]],
  groundNapM: 3.352,
  parts: [
  {
    vertices: [
      [-1.211,-5.6,-0.55],
      [-5.343,-1.97,-0.55],
      [1.218,5.584,-0.55],
      [5.35,1.952,-0.55],
      [1.089,-2.952,-0.55],
      [-2.875,0.873,-0.55],
      [-2.875,0.873,12.381],
      [-2.875,0.873,9.468],
      [1.089,-2.952,9.563],
      [1.089,-2.952,12.321],
      [5.35,1.952,12.467],
      [1.218,5.584,12.522],
      [-5.343,-1.97,9.545],
      [-1.211,-5.6,9.635],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [6,7,8],
      [8,9,6],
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
    line: [[-5.344,-1.966],[-1.212,-5.597]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.96,0.72],[4.15,6.01,0.65],[7.02,8.88,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.52,
    sill: false,
    ledge: 3.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-660-amsterdam",
  name: "IJburglaan 660",
  description: "De gevel aan de waterzijde is circa 5,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000042/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
