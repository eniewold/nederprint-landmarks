// Pand bij Christoffel Plantijngracht (199493) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012199493",
  origin: [116213.06,485397.75],
  groundHeight: 42.374,
  groundSamplePoints: [[2.493,-1.091],[1.843,-2.546],[3.143,0.364],[3.451,-1.519]],
  groundNapM: -0.616,
  sourceNote: " Laag bijgebouw met een vereenvoudigde toegang.",
  courts: 0,
  parts: [
  {
    vertices: [
      [2.561,2.367,-0.55],
      [-0.04,-3.454,-0.55],
      [-2.551,-2.363,-0.55],
      [0.051,3.455,-0.55],
      [-0.04,-3.454,2.154],
      [2.561,2.367,2.123],
      [0.051,3.455,2.204],
      [-2.551,-2.363,2.235],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.04,-3.45],[2.56,2.37]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.92,0.29022544836727776]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-christoffel-plantijngracht-199493-amsterdam",
  name: "Pand bij Christoffel Plantijngracht (199493)",
  description: "De gevel aan de waterzijde is circa 6,37 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/21/TMX7316010203-001885/pano_0000_001161/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
