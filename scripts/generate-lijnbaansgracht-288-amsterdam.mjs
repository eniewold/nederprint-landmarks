// Lijnbaansgracht 288 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177109",
  origin: [120968.27,486078.73],
  groundHeight: 43.679,
  groundSamplePoints: [[-4.559,-5.606],[-3.327,-6.598],[-5.79,-4.613],[-5.217,-6.423]],
  groundNapM: 0.689,
  parts: [
  {
    vertices: [
      [0.02,5.386,-0.55],
      [6.871,3.986,-0.55],
      [-1.249,-6.544,-0.55],
      [-6.175,-2.575,-0.55],
      [-3.658,-4.603,-0.55],
      [3.527,4.67,-0.55],
      [3.527,4.67,11.548],
      [0.02,5.386,7.235],
      [6.871,3.986,7.27],
      [-6.175,-2.575,7.32],
      [-3.658,-4.603,11.68],
      [-1.249,-6.544,7.377],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,2],
      [11,2,8],
      [11,4,2],
      [4,11,10],
      [11,8,10],
      [6,10,8],
      [9,6,7],
      [6,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.174,-2.57],[-1.249,-6.539]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.06,0.72],[4.14,5.47,0.58],[6.37,7.69,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 8.05,
    sill: true,
    ledge: 3.3,
    top: {"center":3.16,"width":5.25,"peak":13.17,"eave":7.9,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-288-amsterdam",
  name: "Lijnbaansgracht 288",
  description: "De gevel aan de waterzijde is circa 6,33 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00558/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
