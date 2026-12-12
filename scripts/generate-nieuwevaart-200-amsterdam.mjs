// Nieuwevaart 200 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180973",
  origin: [123023.28,486908.6],
  groundHeight: 44.425,
  groundSamplePoints: [[3.006,5.04],[4.179,4.341],[1.833,5.739],[3.544,5.942]],
  groundNapM: 1.435,
  parts: [
  {
    vertices: [
      [0.034,-5.268,-0.55],
      [-4.655,-2.47,-0.55],
      [-0.03,5.289,-0.55],
      [4.662,2.493,-0.55],
      [0.724,4.84,-0.55],
      [-3.791,-2.986,-0.55],
      [0.724,4.84,14.845],
      [0.724,4.84,12.696],
      [-0.03,5.289,14.837],
      [4.662,2.493,12.701],
      [-4.655,-2.47,14.503],
      [-3.791,-2.986,12.704],
      [-3.791,-2.986,14.512],
      [0.034,-5.268,12.709],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [2,8,7],
      [7,4,2],
      [6,7,8],
      [4,7,3],
      [9,3,7],
      [11,1,5],
      [11,12,10],
      [1,11,10],
      [7,6,12],
      [12,11,7],
      [3,9,0],
      [13,0,9],
      [10,2,1],
      [2,10,8],
      [11,5,0],
      [0,13,11],
      [12,6,10],
      [8,10,6],
      [9,7,11],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.66,2.482],[-0.031,5.279]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.11,0.65],[7.12,9.07,0.65],[10.08,12.02,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.66,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwevaart-200-amsterdam",
  name: "Nieuwevaart 200",
  description: "De gevel aan de waterzijde is circa 5,46 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00677/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
