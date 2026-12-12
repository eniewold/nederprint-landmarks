// Soesterberghof 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012121746",
  origin: [127298.4,478624.38],
  groundHeight: 41.765,
  groundSamplePoints: [[-0.352,-6.624],[0.736,-6.681],[-1.44,-6.566],[-0.407,-7.672]],
  groundNapM: -1.225,
  parts: [
  {
    vertices: [
      [1.897,-5.392,-0.55],
      [-2.455,-5.16,-0.55],
      [-1.915,5.382,-0.55],
      [2.459,5.144,-0.55],
      [1.933,-4.703,-0.55],
      [-2.441,-4.883,-0.55],
      [2.459,5.144,11.247],
      [-1.915,5.382,11.268],
      [-2.441,-4.883,8.341],
      [-2.455,-5.16,8.323],
      [-2.441,-4.883,11.265],
      [1.897,-5.392,8.396],
      [-0.565,-5.057,8.368],
      [-0.565,-5.057,11.256],
      [-0.159,-4.218,8.431],
      [-0.159,-4.218,11.255],
      [1.933,-4.703,11.245],
      [1.933,-4.703,8.442],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,6],
      [6,3,2],
      [9,5,1],
      [5,9,8],
      [8,2,5],
      [8,10,7],
      [2,8,7],
      [9,1,0],
      [0,11,9],
      [10,8,12],
      [12,13,10],
      [14,15,13],
      [13,12,14],
      [3,6,17],
      [17,4,3],
      [16,17,6],
      [15,14,17],
      [17,16,15],
      [4,17,11],
      [11,0,4],
      [10,13,15],
      [6,7,15],
      [15,16,6],
      [10,15,7],
      [8,9,12],
      [17,14,11],
      [11,12,9],
      [12,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.456,-5.16],[1.896,-5.391]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.58,0.72],[3.77,5.25,0.65],[6.26,7.74,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.38,
    sill: false,
    ledge: 3.1,
    top: {"center":2.18,"width":3.28,"peak":11.26,"eave":8.23,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "soesterberghof-56-amsterdam",
  name: "Soesterberghof 56",
  description: "De gevel aan de waterzijde is circa 4,36 m breed met tuitgevel. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_14-51-47_00036/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
