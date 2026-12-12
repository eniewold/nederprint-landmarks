// Hugo de Grootkade 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158643",
  origin: [120085.57,487417.6],
  groundHeight: 44.233,
  groundSamplePoints: [[2.296,-7.128],[1.161,-7.495],[3.431,-6.761],[2.619,-8.128]],
  groundNapM: 1.243,
  parts: [
  {
    vertices: [
      [-4.155,5.107,-0.55],
      [0.376,6.567,-0.55],
      [4.147,-5.122,-0.55],
      [-0.392,-6.59,-0.55],
      [0.376,6.567,16.359],
      [-4.155,5.107,16.391],
      [4.147,-5.122,16.106],
      [-0.392,-6.59,16.138],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.389,-6.578],[4.15,-5.11]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.51,0.72],[4.59,6.63,0.58],[7.53,9.57,0.58],[10.47,12.51,0.58],[13.41,15.44,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.08,
    sill: true,
    ledge: 4.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "hugo-de-grootkade-4-amsterdam",
  name: "Hugo de Grootkade 4",
  description: "De gevel aan de waterzijde is circa 4,77 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_02544/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
