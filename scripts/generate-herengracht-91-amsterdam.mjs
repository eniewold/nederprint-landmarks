// Herengracht 91 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180437",
  origin: [121186.0,487818.45],
  groundHeight: 43.419,
  groundSamplePoints: [[-6.055,3.999],[-6.701,2.882],[-5.408,5.115],[-6.963,4.525]],
  groundNapM: 0.429,
  parts: [
  {
    vertices: [
      [-3.592,5.541,-0.55],
      [5.882,-0.791,-0.55],
      [4.411,-2.976,-0.55],
      [5.394,-3.636,-0.55],
      [3.942,-5.688,-0.55],
      [-6.179,1.074,-0.55],
      [-6.134,1.119,-0.55],
      [5.235,-3.861,-0.55],
      [-4.988,3.111,-0.55],
      [-3.592,5.541,12.417],
      [-4.988,3.111,17.312],
      [-6.179,1.074,13.062],
      [3.942,-5.688,13.278],
      [5.394,-3.636,16.841],
      [4.411,-2.976,16.853],
      [5.882,-0.791,12.24],
      [-6.134,1.119,13.175],
      [5.235,-3.861,17.323],
    ],
    faces: [
      [6,4,5],
      [8,0,1],
      [2,3,7],
      [2,4,6],
      [2,8,1],
      [4,2,7],
      [8,2,6],
      [9,0,8],
      [8,10,9],
      [11,5,4],
      [4,12,11],
      [2,14,13],
      [13,3,2],
      [1,15,2],
      [14,2,15],
      [0,9,15],
      [15,1,0],
      [5,11,6],
      [16,6,11],
      [16,8,6],
      [8,16,10],
      [7,17,12],
      [12,4,7],
      [3,13,7],
      [17,7,13],
      [12,10,16],
      [16,11,12],
      [10,12,17],
      [15,9,14],
      [17,13,14],
      [10,14,9],
      [10,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.593,5.555],[-6.18,1.089]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.86,0.72],[4.94,7.16,0.58],[8.06,10.28,0.58],[11.18,13.4,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.04,
    sill: true,
    ledge: 4.38,
    top: {"center":2.58,"width":4.08,"peak":16.98,"eave":13.89,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-91-amsterdam",
  name: "Herengracht 91",
  description: "De gevel aan de waterzijde is circa 5,16 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00829/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
