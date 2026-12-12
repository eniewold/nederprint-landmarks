// Annie Boshof 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252084",
  origin: [129388.89,484594.02],
  groundHeight: 44.805,
  groundSamplePoints: [[-5.919,5.203],[-6.805,4.196],[-5.033,6.209],[-6.707,5.896]],
  groundNapM: 1.815,
  parts: [
  {
    vertices: [
      [6.681,-2.3,-0.55],
      [3.142,-6.328,-0.55],
      [-6.676,2.299,-0.55],
      [-3.133,6.325,-0.55],
      [-1.647,5.018,-0.55],
      [-5.133,0.942,-0.55],
      [-1.647,5.018,9.481],
      [-1.647,5.018,6.805],
      [-5.133,0.942,6.658],
      [-5.133,0.942,9.459],
      [6.681,-2.3,9.637],
      [3.142,-6.328,9.613],
      [-6.676,2.299,6.582],
      [-3.133,6.325,6.732],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [9,7,8],
      [7,9,6],
      [7,6,10],
      [0,4,7],
      [7,10,0],
      [8,5,1],
      [8,11,9],
      [11,8,1],
      [12,2,5],
      [5,8,12],
      [12,3,2],
      [3,12,13],
      [3,13,4],
      [7,4,13],
      [0,10,11],
      [11,1,0],
      [12,8,7],
      [7,13,12],
      [6,9,10],
      [11,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.134,6.324],[-6.677,2.298]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,5.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.59,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "annie-boshof-9-amsterdam",
  name: "Annie Boshof 9",
  description: "De gevel aan de waterzijde is circa 5,36 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04539/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
