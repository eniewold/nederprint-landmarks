// Jacob Catskade 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159119",
  origin: [120339.25,488354.69],
  groundHeight: 44.138,
  groundSamplePoints: [[2.727,-7.107],[4.038,-6.602],[1.416,-7.611],[3.104,-8.087]],
  groundNapM: 1.148,
  parts: [
  {
    vertices: [
      [-4.867,4.834,-0.55],
      [0.378,6.851,-0.55],
      [4.865,-4.837,-0.55],
      [-0.381,-6.856,-0.55],
      [0.213,-6.627,-0.55],
      [-0.819,-5.712,-0.55],
      [0.378,6.851,16.529],
      [-4.867,4.834,16.585],
      [-0.819,-5.712,16.838],
      [-0.819,-5.712,16.945],
      [-0.161,-5.819,16.183],
      [-0.161,-5.819,16.95],
      [4.865,-4.837,16.928],
      [-0.381,-6.856,14.428],
      [0.213,-6.627,14.436],
      [0.213,-6.627,16.978],
    ],
    faces: [
      [5,1,2],
      [4,3,5],
      [1,5,0],
      [2,4,5],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [8,9,7],
      [7,5,8],
      [11,8,10],
      [8,11,9],
      [1,6,2],
      [12,2,6],
      [13,5,3],
      [5,13,8],
      [13,3,4],
      [4,14,13],
      [15,10,14],
      [10,15,11],
      [14,4,2],
      [14,12,15],
      [12,14,2],
      [13,10,8],
      [10,13,14],
      [7,9,6],
      [12,6,11],
      [11,15,12],
      [11,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.38,-6.856],[4.865,-4.838]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.71,0.72],[4.79,6.97,0.58],[7.87,10.06,0.58],[10.96,13.15,0.58],[14.05,16.23,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.87,
    sill: true,
    ledge: 4.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-14-amsterdam",
  name: "Jacob Catskade 14",
  description: "De gevel aan de waterzijde is circa 5,62 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02098/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
