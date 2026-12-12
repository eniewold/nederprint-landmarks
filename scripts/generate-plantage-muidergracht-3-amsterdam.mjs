// Plantage Muidergracht 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181038",
  origin: [122422.57,486601.86],
  groundHeight: 43.451,
  groundSamplePoints: [[-2.627,-4.627],[-1.601,-5.213],[-3.653,-4.04],[-3.148,-5.538]],
  groundNapM: 0.461,
  parts: [
  {
    vertices: [
      [0.096,-4.613,-0.55],
      [-4.008,-2.267,-0.55],
      [-0.089,4.63,-0.55],
      [4.02,2.296,-0.55],
      [2.213,-0.885,-0.55],
      [-1.89,1.46,-0.55],
      [2.213,-0.885,14.487],
      [4.02,2.296,11.069],
      [-1.89,1.46,14.55],
      [-4.008,-2.267,10.555],
      [-0.089,4.63,11.143],
      [0.096,-4.613,10.492],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,7],
      [7,3,2],
      [11,1,0],
      [1,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,7],
      [7,10,8],
      [8,9,6],
      [11,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.009,-2.282],[0.095,-4.627]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.71,0.72],[4.79,6.96,0.58],[7.86,10.03,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.95,
    sill: true,
    ledge: 4.51,
    top: {"center":2.36,"width":3.65,"peak":13.34,"eave":10.8,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-muidergracht-3-amsterdam",
  name: "Plantage Muidergracht 3",
  description: "De gevel aan de waterzijde is circa 4,73 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track24_Sphere_00142/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
