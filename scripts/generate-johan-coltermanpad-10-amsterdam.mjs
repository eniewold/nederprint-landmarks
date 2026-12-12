// Johan Coltermanpad 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239332",
  origin: [115369.62,488172.42],
  groundHeight: 42.319,
  groundSamplePoints: [[-0.242,7.665],[1.11,7.689],[-1.594,7.641],[-0.261,8.715]],
  groundNapM: -0.671,
  parts: [
  {
    vertices: [
      [-2.969,-3.741,-0.55],
      [-2.731,-3.735,-0.55],
      [-2.918,6.271,-0.55],
      [2.697,6.371,-0.55],
      [3.016,-6.136,-0.55],
      [-2.917,-6.252,-0.55],
      [2.947,-3.422,-0.55],
      [-2.965,-3.886,-0.55],
      [-2.731,-3.735,8.86],
      [-2.969,-3.741,8.861],
      [-2.965,-3.886,3.126],
      [-2.965,-3.886,8.859],
      [-2.918,6.271,8.991],
      [2.697,6.371,8.97],
      [2.947,-3.422,8.842],
      [2.947,-3.422,3.099],
      [3.016,-6.136,3.153],
      [-2.917,-6.252,3.173],
    ],
    faces: [
      [6,2,3],
      [1,6,4],
      [1,5,7],
      [7,0,1],
      [2,6,1],
      [5,1,4],
      [0,9,8],
      [8,1,0],
      [10,0,7],
      [10,11,9],
      [0,10,9],
      [8,2,1],
      [2,8,12],
      [2,12,13],
      [13,3,2],
      [3,13,15],
      [15,6,3],
      [14,15,13],
      [14,10,15],
      [10,14,11],
      [6,15,4],
      [16,4,15],
      [10,7,5],
      [5,17,10],
      [16,5,4],
      [5,16,17],
      [8,9,11],
      [13,12,14],
      [8,11,14],
      [8,14,12],
      [15,10,16],
      [17,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.486,6.363],[-2.922,6.267]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.04,0.72],[3.84,5.5,0.65],[6.39,8.05,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.93,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-coltermanpad-10-amsterdam",
  name: "Johan Coltermanpad 10",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/20/TMX7316010203-001883/pano_0001_003850/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
