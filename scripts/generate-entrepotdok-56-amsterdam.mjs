// Entrepotdok 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181247",
  origin: [122895.65,486819.16],
  groundHeight: 43.819,
  groundSamplePoints: [[-3.359,-5.802],[-4.575,-5.095],[-2.142,-6.508],[-3.886,-6.71]],
  groundNapM: 0.829,
  parts: [
  {
    vertices: [
      [-0.25,-6.049,-0.55],
      [-5.116,-3.222,-0.55],
      [0.236,6.044,-0.55],
      [5.113,3.235,-0.55],
      [3.29,0.081,-0.55],
      [2.336,-1.572,-0.55],
      [-2.542,1.233,-0.55],
      [-1.365,3.271,-0.55],
      [5.113,3.235,18.012],
      [0.236,6.044,18.075],
      [-1.365,3.271,21.175],
      [-2.542,1.233,18.82],
      [-5.116,-3.222,18.716],
      [-0.25,-6.049,18.728],
      [3.29,0.081,20.742],
      [3.29,0.081,21.537],
      [1.614,1.529,21.157],
      [2.336,-1.572,18.832],
    ],
    faces: [
      [7,3,4],
      [1,5,0],
      [5,1,6],
      [3,7,2],
      [5,6,4],
      [6,7,4],
      [2,9,8],
      [8,3,2],
      [11,7,6],
      [7,11,10],
      [9,2,7],
      [7,10,9],
      [12,6,1],
      [6,12,11],
      [12,1,0],
      [0,13,12],
      [14,15,16],
      [3,8,4],
      [14,4,8],
      [15,14,8],
      [4,14,17],
      [17,5,4],
      [5,17,13],
      [13,0,5],
      [9,10,16],
      [15,8,16],
      [9,16,8],
      [16,10,11],
      [17,14,16],
      [16,11,17],
      [11,12,17],
      [13,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.113,-3.221],[-0.248,-6.048]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.4,0.72],[4.48,6.47,0.58],[7.37,9.37,0.58],[10.27,12.26,0.58],[13.16,15.15,0.58],[16.05,18.05,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 18.69,
    sill: true,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "entrepotdok-56-amsterdam",
  name: "Entrepotdok 56",
  description: "De gevel aan de waterzijde is circa 5,63 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01779/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
