// Pand bij Osdorpergracht (198419) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012198419",
  origin: [115552.9,486126.54],
  groundHeight: 42.195,
  groundSamplePoints: [[0.047,-2.899],[0.777,-2.888],[-0.683,-2.911],[0.064,-3.949]],
  groundNapM: -0.795,
  parts: [
  {
    vertices: [
      [-1.482,1.524,-0.55],
      [1.438,1.571,-0.55],
      [1.485,-1.519,-0.55],
      [-1.435,-1.566,-0.55],
      [1.438,1.571,2.646],
      [-1.482,1.524,2.649],
      [1.485,-1.519,2.631],
      [-1.435,-1.566,2.633],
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
    line: [[-1.435,-1.573],[1.485,-1.526]],
    margin: 0.23,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.95,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-osdorpergracht-198419-amsterdam",
  name: "Pand bij Osdorpergracht (198419)",
  description: "De gevel aan de waterzijde is circa 2,92 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_24_09_11_56_00751/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
