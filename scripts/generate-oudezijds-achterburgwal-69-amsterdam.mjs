// Oudezijds Achterburgwal 69 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171788",
  origin: [121734.09,487345.67],
  groundHeight: 43.413,
  groundSamplePoints: [[-3.311,1.942],[-4.352,0.306],[-2.271,3.578],[-4.197,2.505]],
  groundNapM: 0.423,
  parts: [
  {
    vertices: [
      [0.276,-4.402,-0.55],
      [-4.253,-2.055,-0.55],
      [-0.09,4.489,-0.55],
      [4.16,2.019,-0.55],
      [-0.486,3.868,-0.55],
      [3.854,1.514,-0.55],
      [0.946,-3.294,-0.55],
      [-2.71,-2.854,-0.55],
      [-3.749,-1.264,-0.55],
      [3.854,1.514,14.771],
      [4.16,2.019,13.301],
      [-3.749,-1.264,14.132],
      [-4.253,-2.055,14.367],
      [-0.486,3.868,14.664],
      [-3.749,-1.264,14.589],
      [-2.71,-2.854,12.366],
      [0.276,-4.402,12.196],
      [-0.09,4.489,12.832],
      [-2.53,-1.791,14.619],
      [-2.53,-1.791,12.591],
      [0.946,-3.294,12.454],
      [0.946,-3.294,14.704],
    ],
    faces: [
      [5,2,3],
      [6,0,7],
      [7,1,8],
      [2,5,4],
      [8,6,7],
      [6,8,4],
      [6,4,5],
      [3,10,5],
      [9,5,10],
      [11,8,1],
      [1,12,11],
      [11,4,8],
      [11,14,13],
      [4,11,13],
      [16,7,0],
      [7,16,15],
      [15,1,7],
      [1,15,12],
      [2,17,3],
      [10,3,17],
      [21,19,20],
      [19,21,18],
      [18,11,19],
      [11,18,14],
      [17,2,4],
      [4,13,17],
      [6,20,16],
      [16,0,6],
      [5,9,20],
      [20,6,5],
      [21,20,9],
      [12,15,19],
      [19,11,12],
      [9,10,17],
      [17,13,9],
      [19,15,20],
      [16,20,15],
      [13,14,18],
      [21,9,18],
      [13,18,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.091,4.49],[-4.253,-2.055]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.98,0.72],[5.06,7.37,0.58],[8.27,10.58,0.58],[11.48,13.79,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.43,
    sill: true,
    ledge: 4.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-69-amsterdam",
  name: "Oudezijds Achterburgwal 69",
  description: "De gevel aan de waterzijde is circa 7,76 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01508/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
