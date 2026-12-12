// Geldersekade 70 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182369",
  origin: [121896.73,487531.19],
  groundHeight: 44.607,
  groundSamplePoints: [[4.595,-2.433],[4.84,-1.668],[4.35,-3.198],[5.595,-2.753]],
  groundNapM: 1.617,
  parts: [
  {
    vertices: [
      [-4.024,0.683,-0.55],
      [-2.548,3.437,-0.55],
      [3.799,-0.488,-0.55],
      [2.819,-3.548,-0.55],
      [-1.469,-0.896,-0.55],
      [-0.13,1.941,-0.55],
      [3.36,-1.855,-0.55],
      [-4.024,0.683,11.327],
      [-1.469,-0.896,11.424],
      [-0.815,0.49,14.069],
      [-0.815,0.49,11.54],
      [-1.469,-0.896,13.264],
      [2.819,-3.548,13.127],
      [-2.548,3.437,11.569],
      [3.36,-1.855,14.045],
      [3.799,-0.488,13.246],
      [-0.13,1.941,13.16],
      [-0.13,1.941,11.661],
    ],
    faces: [
      [5,0,1],
      [5,2,6],
      [6,3,4],
      [0,5,4],
      [5,6,4],
      [7,0,4],
      [4,8,7],
      [11,10,8],
      [10,11,9],
      [8,4,3],
      [8,12,11],
      [12,8,3],
      [7,1,0],
      [1,7,13],
      [6,14,12],
      [12,3,6],
      [2,15,6],
      [14,6,15],
      [16,17,10],
      [10,9,16],
      [1,13,5],
      [17,5,13],
      [17,16,15],
      [2,5,17],
      [17,15,2],
      [11,12,14],
      [14,9,11],
      [7,8,10],
      [17,13,10],
      [7,10,13],
      [9,14,15],
      [15,16,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.819,-3.551],[3.799,-0.491]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.18,0.72],[4.37,6.52,0.65],[7.53,9.67,0.65],[10.68,12.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.47,
    sill: false,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-70-amsterdam",
  name: "Geldersekade 70",
  description: "De gevel aan de waterzijde is circa 3,21 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00487/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
