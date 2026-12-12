// Pand bij Nieuwe Vaart (242938) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012242938",
  origin: [124311.42,486713.82],
  groundHeight: 43.576,
  groundSamplePoints: [[0.025,-4.401],[1.275,-4.394],[-1.225,-4.408],[0.031,-5.451]],
  groundNapM: 0.586,
  parts: [
  {
    vertices: [
      [-2.514,3.056,-0.55],
      [2.487,3.082,-0.55],
      [2.517,-3.028,-0.55],
      [-2.482,-3.054,-0.55],
      [2.487,3.082,3.047],
      [-2.514,3.056,3.052],
      [2.517,-3.028,3.714],
      [-2.482,-3.054,3.719],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-2.482,-3.064],[2.518,-3.038]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.01,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.65,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-242938-amsterdam",
  name: "Pand bij Nieuwe Vaart (242938)",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000217/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
