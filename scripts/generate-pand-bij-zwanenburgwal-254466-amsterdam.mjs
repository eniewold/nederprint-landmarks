// Pand bij Zwanenburgwal (254466) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254466",
  origin: [121819.59,486862.38],
  groundHeight: 43.924,
  groundSamplePoints: [[-3.025,-3.175],[-2.413,-3.584]],
  groundNapM: 0.934,
  parts: [
  {
    vertices: [
      [0.458,3.278,-0.55],
      [2.88,1.627,-0.55],
      [-0.435,-3.294,-0.55],
      [-2.887,-1.656,-0.55],
      [2.88,1.627,3.21],
      [0.458,3.278,3.217],
      [-0.435,-3.294,3.198],
      [-2.887,-1.656,3.205],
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
    line: [[0.457,3.29],[-2.888,-1.643]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.53,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zwanenburgwal-254466-amsterdam",
  name: "Pand bij Zwanenburgwal (254466)",
  description: "De gevel aan de waterzijde is circa 5,96 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000776/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
