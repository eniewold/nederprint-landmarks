// Prinsengracht 298 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173876",
  origin: [120613.72,487015.59],
  groundHeight: 43.839,
  groundSamplePoints: [[6.438,1.907],[6.365,0.762],[7.486,1.84],[7.413,0.695]],
  groundNapM: 0.849,
  parts: [
  {
    vertices: [
      [-7.339,-1.301,-0.55],
      [5.239,4.298,-0.55],
      [4.946,-0.282,-0.55],
      [-2.373,-3.472,-0.55],
      [-6.531,-2.907,-0.55],
      [-4.286,0.058,-0.55],
      [-3.423,-1.551,-0.55],
      [5.116,2.38,-0.55],
      [-4.286,0.058,8.145],
      [-7.339,-1.301,8.308],
      [5.239,4.298,9.516],
      [-4.286,0.058,9.417],
      [-3.423,-1.551,12.36],
      [-3.423,-1.551,6.718],
      [-2.373,-3.472,8.761],
      [4.946,-0.282,8.713],
      [-6.531,-2.907,6.903],
      [5.116,2.38,12.62],
      [-3.475,-1.453,12.543],
      [-3.475,-1.453,6.805],
    ],
    faces: [
      [5,4,0],
      [5,1,7],
      [6,2,3],
      [4,5,6],
      [6,7,2],
      [7,6,5],
      [0,9,8],
      [8,5,0],
      [8,11,10],
      [1,5,8],
      [8,10,1],
      [13,6,3],
      [13,14,12],
      [14,13,3],
      [15,3,2],
      [3,15,14],
      [16,0,4],
      [0,16,9],
      [1,10,7],
      [17,7,10],
      [12,19,13],
      [19,12,18],
      [7,17,15],
      [15,2,7],
      [11,8,19],
      [19,18,11],
      [13,4,6],
      [4,13,16],
      [17,18,12],
      [17,14,15],
      [14,17,12],
      [17,10,18],
      [11,18,10],
      [8,9,16],
      [13,19,16],
      [8,16,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.945,-0.297],[5.237,4.283]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.65,0.72],[4.73,6.65,0.58],[7.55,9.48,0.58]],
    depth: 0.26,
    arch: 0.35,
    crown: 10.12,
    sill: false,
    ledge: 4.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-298-amsterdam",
  name: "Prinsengracht 298",
  description: "De gevel aan de waterzijde is circa 4,59 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02315/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
