// Bilderdijkkade 34 · pand 156610 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156610",
  origin: [119670.59,486968.64],
  groundHeight: 44.006,
  groundSamplePoints: [[6.933,2.944],[6.383,4.255],[7.484,1.633],[7.902,3.35]],
  groundNapM: 1.016,
  parts: [
  {
    vertices: [
      [-6.779,0.139,-0.55],
      [4.589,5.043,-0.55],
      [6.791,-0.204,-0.55],
      [-4.709,-5.013,-0.55],
      [4.589,5.043,15.749],
      [-6.779,0.139,15.479],
      [6.791,-0.204,15.778],
      [-4.709,-5.013,15.506],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.789,-0.201],[4.588,5.044]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.46,0.72],[4.65,7.36,0.65],[8.37,11.07,0.65],[12.08,14.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.71,
    sill: false,
    ledge: 4.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-34-12156610-amsterdam",
  name: "Bilderdijkkade 34 · pand 156610",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00916/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
