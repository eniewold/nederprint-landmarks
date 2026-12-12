// Pand bij Singelgracht (193729) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012193729",
  origin: [120390.14,486383.29],
  groundHeight: 43.563,
  groundSamplePoints: [[-0.242,3.902],[-0.721,4.837]],
  groundNapM: 0.573,
  parts: [
  {
    vertices: [
      [-3.793,0.576,-0.55],
      [1.756,3.417,-0.55],
      [3.793,-0.563,-0.55],
      [-1.757,-3.403,-0.55],
      [1.756,3.417,3.528],
      [-3.793,0.576,3.484],
      [3.793,-0.563,3.532],
      [-1.757,-3.403,3.488],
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
    line: [[3.796,-0.57],[1.76,3.41]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.85,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.49,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-singelgracht-193729-amsterdam",
  name: "Pand bij Singelgracht (193729)",
  description: "De gevel aan de waterzijde is circa 4,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000724/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
