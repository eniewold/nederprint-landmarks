// Prinsengracht 78 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173303",
  origin: [120819.52,487858.54],
  groundHeight: 43.443,
  groundSamplePoints: [[5.742,-4.213],[5.202,-5.157],[6.282,-3.269],[6.653,-4.735]],
  groundNapM: 0.453,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 8 m².",
  parts: [
  {
    vertices: [
      [-4.034,-0.01,-0.55],
      [-2.87,2.038,-0.55],
      [-2.695,1.918,-0.55],
      [-1.58,3.554,-0.55],
      [5.653,-1.647,-0.55],
      [3.491,-5.422,-0.55],
      [4.763,-3.202,-0.55],
      [4.763,-3.202,11.732],
      [5.653,-1.647,8.658],
      [-4.034,-0.01,8.368],
      [3.491,-5.422,7.814],
      [-2.695,1.918,11.97],
      [-2.87,2.038,11.976],
      [-1.58,3.554,8.557],
    ],
    faces: [
      [2,4,6],
      [6,5,0],
      [0,1,2],
      [4,2,3],
      [6,0,2],
      [4,8,6],
      [7,6,8],
      [10,0,5],
      [0,10,9],
      [6,7,10],
      [10,5,6],
      [1,12,11],
      [11,2,1],
      [13,3,2],
      [2,11,13],
      [3,13,4],
      [8,4,13],
      [9,1,0],
      [1,9,12],
      [11,7,13],
      [8,13,7],
      [11,9,10],
      [10,7,11],
      [9,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.49,-5.43],[5.651,-1.655]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.24,0.72],[4.32,5.97,0.58],[6.87,8.52,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.16,
    sill: true,
    ledge: 3.76,
    top: {"center":2.17,"width":3.27,"peak":11.7,"eave":9.01,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-78-amsterdam",
  name: "Prinsengracht 78",
  description: "De gevel aan de waterzijde is circa 4,35 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01906/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
