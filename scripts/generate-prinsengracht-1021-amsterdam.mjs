// Prinsengracht 1021 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179697",
  origin: [121463.5,486130.24],
  groundHeight: 43.822,
  groundSamplePoints: [[-2.461,-10.007],[-1.311,-10.285],[-3.611,-9.73],[-2.707,-11.028]],
  groundNapM: 0.832,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 10 m².",
  parts: [
  {
    vertices: [
      [0.155,-9.237,-0.55],
      [-4.445,-8.126,-0.55],
      [-1.083,6.555,-0.55],
      [3.646,6.005,-0.55],
      [0.917,6.097,-0.55],
      [1.391,6.114,-0.55],
      [-1.262,-8.894,-0.55],
      [-2.692,-8.549,-0.55],
      [-1.083,6.555,12.729],
      [-4.445,-8.126,12.582],
      [-2.692,-8.549,15.486],
      [-1.262,-8.894,15.397],
      [0.155,-9.237,12.968],
      [3.646,6.005,13.07],
      [1.391,6.114,16.769],
      [-1.57,-6.87,16.66],
      [-1.57,-6.87,15.6],
      [-1.048,-7.701,15.501],
      [0.917,6.097,16.033],
      [-2.359,-7.346,15.586],
    ],
    faces: [
      [0,5,3],
      [4,0,6],
      [2,7,1],
      [7,2,4],
      [0,4,5],
      [7,4,6],
      [9,2,1],
      [2,9,8],
      [11,7,6],
      [7,11,10],
      [12,6,0],
      [6,12,11],
      [9,1,7],
      [7,10,9],
      [5,14,13],
      [13,3,5],
      [15,16,17],
      [2,8,4],
      [18,4,8],
      [16,15,19],
      [4,18,5],
      [14,5,18],
      [3,13,12],
      [12,0,3],
      [11,17,10],
      [19,10,17],
      [16,19,17],
      [19,8,9],
      [9,10,19],
      [18,15,14],
      [15,8,19],
      [8,15,18],
      [17,11,12],
      [14,15,13],
      [12,13,17],
      [17,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.444,-8.14],[0.156,-9.25]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.77,0.72],[4.85,7.02,0.58],[7.92,10.08,0.58],[10.98,13.14,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.78,
    sill: true,
    ledge: 4.29,
    top: {"center":2.37,"width":3.65,"peak":16.17,"eave":13.63,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-1021-amsterdam",
  name: "Prinsengracht 1021",
  description: "De gevel aan de waterzijde is circa 4,73 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01533/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
