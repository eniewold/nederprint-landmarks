// George Sliekerkade 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012072524",
  origin: [128729.21,485034.71],
  groundHeight: 44.578,
  groundSamplePoints: [[-4.797,4.258],[-3.858,5.281],[-5.736,3.235],[-5.57,4.968]],
  groundNapM: 1.588,
  parts: [
  {
    vertices: [
      [1.999,-5.453,-0.55],
      [-5.68,1.295,-0.55],
      [-2.832,4.538,-0.55],
      [-2.759,4.474,-0.55],
      [-1.925,5.388,-0.55],
      [5.672,-1.269,-0.55],
      [-2.759,4.474,6.381],
      [-2.832,4.538,6.382],
      [-1.925,5.388,6.414],
      [-5.68,1.295,6.266],
      [1.999,-5.453,6.193],
      [5.672,-1.269,6.342],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,6],
      [6,3,2],
      [6,4,3],
      [4,6,8],
      [10,1,0],
      [1,10,9],
      [9,2,1],
      [2,9,7],
      [5,11,10],
      [10,0,5],
      [4,8,11],
      [11,5,4],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.924,5.392],[-5.68,1.299]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.85,0.72],[4.04,5.61,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.25,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "george-sliekerkade-8-amsterdam",
  name: "George Sliekerkade 8",
  description: "De gevel aan de waterzijde is circa 5,56 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00031/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
