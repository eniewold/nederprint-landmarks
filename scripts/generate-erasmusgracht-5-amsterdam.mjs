// Erasmusgracht 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012093266",
  origin: [118301.77,487632.04],
  groundHeight: 43.648,
  groundSamplePoints: [[-1.419,4.402],[1.376,5.312],[-4.215,3.491],[-1.744,5.4]],
  groundNapM: 0.658,
  parts: [
  {
    vertices: [
      [-6.592,1.307,-0.55],
      [4.565,4.941,-0.55],
      [4.617,4.796,-0.55],
      [6.778,-0.925,-0.55],
      [-4.497,-5.128,-0.55],
      [-4.497,-5.128,16.322],
      [6.778,-0.925,16.395],
      [4.617,4.796,16.373],
      [4.565,4.941,16.372],
      [-6.592,1.307,16.3],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,0,2],
      [5,4,3],
      [3,6,5],
      [2,7,3],
      [6,3,7],
      [1,8,2],
      [7,2,8],
      [9,0,4],
      [4,5,9],
      [0,9,1],
      [8,1,9],
      [5,6,7],
      [8,9,7],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.59,4.939],[-6.592,1.297]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.25,2.81,0.72],[4.35,6.43,0.65],[7.4,9.48,0.65],[10.35,12.43,0.65],[13.29,15.37,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.27,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "erasmusgracht-5-amsterdam",
  name: "Erasmusgracht 5",
  description: "De gevel aan de waterzijde is circa 11,76 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-02_13-35-18_00983/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
