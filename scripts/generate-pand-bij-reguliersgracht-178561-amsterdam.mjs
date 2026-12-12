// Pand bij Reguliersgracht (178561) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178561",
  origin: [121571.24,486143.89],
  groundHeight: 44.37,
  groundSamplePoints: [[-3.846,-1.194],[-3.476,-2.342],[-4.215,-0.046],[-4.845,-1.516]],
  groundNapM: 1.38,
  parts: [
  {
    vertices: [
      [-1.823,-3.063,-0.55],
      [-3.3,1.528,-0.55],
      [1.888,3.05,-0.55],
      [3.258,-1.467,-0.55],
      [0.897,2.76,-0.55],
      [2.271,-1.777,-0.55],
      [3.258,-1.467,2.094],
      [1.888,3.05,2.086],
      [0.897,2.76,3.551],
      [-3.3,1.528,3.529],
      [-1.823,-3.063,3.54],
      [2.271,-1.777,3.561],
    ],
    faces: [
      [0,1,4],
      [4,2,3],
      [5,0,4],
      [4,3,5],
      [2,7,3],
      [6,3,7],
      [4,8,7],
      [7,2,4],
      [9,1,0],
      [0,10,9],
      [1,9,4],
      [8,4,9],
      [10,0,5],
      [5,11,10],
      [6,5,3],
      [5,6,11],
      [9,10,8],
      [11,8,10],
      [7,8,6],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.299,1.515],[-1.822,-3.076]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.85,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: 3.49,
    sill: true,
    ledge: null,
  },
  {
    line: [[-1.822,-3.076],[3.258,-1.48]],
    margin: 0.43,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.86,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-reguliersgracht-178561-amsterdam",
  name: "Pand bij Reguliersgracht (178561)",
  description: "De gevel aan de waterzijde is circa 4,82 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02008/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
