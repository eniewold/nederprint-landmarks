// Scheepsbouwweg 125 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249143",
  origin: [121791.44,491045.99],
  groundHeight: 44.257,
  groundSamplePoints: [[7.536,-2.085],[7.836,-1.0],[7.236,-3.169],[6.524,-1.805]],
  groundNapM: 1.267,
  parts: [
  {
    vertices: [
      [4.624,-3.598,-0.55],
      [-5.819,-0.707,-0.55],
      [-4.618,3.632,-0.55],
      [5.824,0.74,-0.55],
      [-3.675,-1.301,-0.55],
      [-2.03,2.916,-0.55],
      [-2.03,2.916,3.579],
      [-4.618,3.632,3.641],
      [5.824,0.74,7.007],
      [-2.03,2.916,6.922],
      [-5.819,-0.707,3.622],
      [-3.675,-1.301,3.571],
      [4.624,-3.598,6.98],
      [-3.675,-1.301,6.89],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [2,7,6],
      [6,5,2],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [10,2,1],
      [2,10,7],
      [11,1,4],
      [1,11,10],
      [3,8,12],
      [12,0,3],
      [11,4,0],
      [11,12,13],
      [12,11,0],
      [13,6,11],
      [6,13,9],
      [7,10,11],
      [11,6,7],
      [12,8,9],
      [9,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.623,-3.614],[5.823,0.724]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.2,0.72],[4.39,6.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.94,
    sill: false,
    ledge: 3.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-125-amsterdam",
  name: "Scheepsbouwweg 125",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00411/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
