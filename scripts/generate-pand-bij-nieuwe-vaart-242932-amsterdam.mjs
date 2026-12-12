// Pand bij Nieuwe Vaart (242932) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012242932",
  origin: [124266.42,486713.59],
  groundHeight: 43.561,
  groundSamplePoints: [[0.026,-4.401],[1.276,-4.395],[-1.224,-4.408],[0.031,-5.451]],
  groundNapM: 0.571,
  parts: [
  {
    vertices: [
      [-2.513,3.055,-0.55],
      [2.487,3.081,-0.55],
      [2.518,-3.029,-0.55],
      [-2.482,-3.055,-0.55],
      [2.487,3.081,3.064],
      [-2.513,3.055,3.071],
      [2.518,-3.029,3.736],
      [-2.482,-3.055,3.743],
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
    line: [[-2.481,-3.064],[2.519,-3.038]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.03,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.67,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-242932-amsterdam",
  name: "Pand bij Nieuwe Vaart (242932)",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000213/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
