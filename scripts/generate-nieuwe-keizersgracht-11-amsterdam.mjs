// Nieuwe Keizersgracht 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181856",
  origin: [122155.04,486480.31],
  groundHeight: 43.911,
  groundSamplePoints: [[3.583,-0.002],[-2.933,-2.053]],
  groundNapM: 0.921,
  parts: [
  {
    vertices: [
      [-1.319,-2.666,-0.55],
      [-2.618,1.464,-0.55],
      [1.321,2.703,-0.55],
      [2.621,-1.425,-0.55],
      [-1.319,-2.666,4.416],
      [2.621,-1.425,4.454],
      [1.321,2.703,4.436],
      [-2.618,1.464,4.398],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,0,3],
      [3,5,4],
      [2,6,3],
      [5,3,6],
      [1,7,2],
      [6,2,7],
      [7,1,0],
      [0,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.32,-2.68],[2.62,-1.44]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.74,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.38,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-keizersgracht-11-amsterdam",
  name: "Nieuwe Keizersgracht 11",
  description: "De gevel aan de waterzijde is circa 4,13 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_001091/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
