// Keizersgracht 710 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171023",
  origin: [121508.67,486245.12],
  groundHeight: 44.029,
  groundSamplePoints: [[3.383,14.944],[4.805,14.633],[1.961,15.255],[3.607,15.97]],
  groundNapM: 1.039,
  parts: [
  {
    vertices: [
      [0.25,14.259,-0.55],
      [5.938,13.016,-0.55],
      [-0.27,-14.271,-0.55],
      [-5.92,-12.993,-0.55],
      [-3.448,-13.552,-0.55],
      [2.942,13.671,-0.55],
      [2.942,13.671,17.06],
      [0.25,14.259,12.66],
      [5.938,13.016,12.447],
      [-5.92,-12.993,12.648],
      [-3.448,-13.552,16.694],
      [-0.27,-14.271,11.795],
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
      [9,0,3],
      [0,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.939,13.003],[0.25,14.247]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.67,0.72],[4.75,6.84,0.58],[7.74,9.83,0.58],[10.73,12.82,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.46,
    sill: true,
    ledge: 4.19,
    top: {"center":2.91,"width":4.74,"peak":16.8,"eave":13.31,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-710-amsterdam",
  name: "Keizersgracht 710",
  description: "De gevel aan de waterzijde is circa 5,82 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00833/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
