// Korte Marnixkade 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173750",
  origin: [120628.91,488622.84],
  groundHeight: 44.447,
  groundSamplePoints: [[-6.722,2.1],[-6.749,3.682],[-6.696,0.518],[-7.772,2.083]],
  groundNapM: 1.457,
  parts: [
  {
    vertices: [
      [4.143,-5.042,-0.55],
      [-5.319,-1.038,-0.55],
      [-5.424,5.29,-0.55],
      [6.45,0.413,-0.55],
      [-5.319,-1.038,18.047],
      [4.143,-5.042,17.358],
      [6.45,0.413,17.271],
      [-5.424,5.29,18.133],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.425,5.286],[-5.32,-1.041]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.85,0.72],[4.04,5.9,0.65],[6.91,8.76,0.65],[9.77,11.63,0.65],[12.64,14.5,0.65],[15.51,17.37,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 18.01,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-marnixkade-5-amsterdam",
  name: "Korte Marnixkade 5",
  description: "De gevel aan de waterzijde is circa 6,33 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02038/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
