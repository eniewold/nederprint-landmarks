// Bert Haanstrakade 424 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248125",
  origin: [128691.38,485455.76],
  groundHeight: 44.021,
  groundSamplePoints: [[-7.088,0.725],[-6.305,0.025]],
  groundNapM: 1.031,
  parts: [
  {
    vertices: [
      [-2.804,-8.298,-0.55],
      [-8.033,-3.94,-0.55],
      [-1.905,3.078,-0.55],
      [-1.762,2.955,-0.55],
      [2.905,8.313,-0.55],
      [4.933,6.529,-0.55],
      [5.063,6.616,-0.55],
      [8.03,3.999,-0.55],
      [-0.711,-5.952,-0.55],
      [-1.762,2.955,10.281],
      [-1.905,3.078,10.284],
      [2.905,8.313,10.311],
      [-8.033,-3.94,10.245],
      [-2.804,-8.298,10.129],
      [-0.711,-5.952,10.142],
      [8.03,3.999,10.196],
      [4.933,6.529,10.264],
      [5.063,6.616,10.264],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,7],
      [1,8,0],
      [8,1,3],
      [3,5,7],
      [8,3,7],
      [2,10,9],
      [9,3,2],
      [9,4,3],
      [4,9,11],
      [13,1,0],
      [1,13,12],
      [8,14,13],
      [13,0,8],
      [12,2,1],
      [2,12,10],
      [7,15,14],
      [14,8,7],
      [4,11,16],
      [16,5,4],
      [5,16,17],
      [17,6,5],
      [6,17,15],
      [15,7,6],
      [13,14,12],
      [10,12,9],
      [16,11,9],
      [15,17,16],
      [9,12,14],
      [15,16,9],
      [15,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.032,-3.937],[-2.804,-8.295]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.16,0.72],[4.35,6.4,0.65],[7.41,9.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.11,
    sill: false,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "bert-haanstrakade-424-amsterdam",
  name: "Bert Haanstrakade 424",
  description: "De gevel aan de waterzijde is circa 6,81 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000599/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
