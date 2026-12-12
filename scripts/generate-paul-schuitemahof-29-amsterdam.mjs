// Paul Schuitemahof 29 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012128333",
  origin: [128440.75,485599.14],
  groundHeight: 43.148,
  groundSamplePoints: [[5.151,-0.941],[5.939,-1.635]],
  groundNapM: 0.158,
  parts: [
  {
    vertices: [
      [1.207,6.104,-0.55],
      [5.923,1.973,-0.55],
      [-1.214,-6.125,-0.55],
      [-5.921,-1.984,-0.55],
      [-3.773,0.453,-0.55],
      [2.199,-2.252,-0.55],
      [-3.773,0.453,13.159],
      [-3.773,0.453,10.261],
      [-1.281,-0.676,10.246],
      [-1.281,-0.676,13.139],
      [-5.921,-1.984,10.303],
      [5.923,1.973,13.132],
      [1.207,6.104,13.187],
      [-1.214,-6.125,10.293],
      [2.199,-2.252,13.111],
      [2.199,-2.252,10.226],
      [0.444,-1.457,13.125],
      [0.444,-1.457,10.236],
      [-0.282,-0.406,13.137],
      [-0.282,-0.406,10.234],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [9,7,8],
      [7,9,6],
      [7,4,3],
      [3,10,7],
      [0,12,11],
      [11,1,0],
      [13,3,2],
      [3,13,10],
      [1,11,15],
      [15,5,1],
      [14,15,11],
      [5,15,2],
      [13,2,15],
      [14,17,15],
      [17,14,16],
      [7,0,4],
      [7,6,12],
      [0,7,12],
      [16,19,17],
      [19,16,18],
      [18,8,19],
      [8,18,9],
      [13,15,17],
      [7,10,8],
      [17,19,8],
      [13,8,10],
      [13,17,8],
      [12,6,18],
      [14,11,18],
      [18,16,14],
      [9,18,6],
      [12,18,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.922,1.976],[1.206,6.108]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.09,0.72],[4.28,6.34,0.65],[7.35,9.4,0.65],[10.41,12.46,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.1,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-29-amsterdam",
  name: "Paul Schuitemahof 29",
  description: "De gevel aan de waterzijde is circa 6,27 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000571/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
