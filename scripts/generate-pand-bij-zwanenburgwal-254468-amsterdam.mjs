// Pand bij Zwanenburgwal (254468) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254468",
  origin: [121810.97,486849.65],
  groundHeight: 43.909,
  groundSamplePoints: [[-3.02,-3.174],[-2.408,-3.583]],
  groundNapM: 0.919,
  parts: [
  {
    vertices: [
      [0.457,3.279,-0.55],
      [2.881,1.626,-0.55],
      [-0.433,-3.292,-0.55],
      [-2.88,-1.655,-0.55],
      [2.881,1.626,3.199],
      [0.457,3.279,3.209],
      [-0.433,-3.292,3.202],
      [-2.88,-1.655,3.212],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.456,3.291],[-2.882,-1.643]],
    margin: 0.24,
    bays: 3,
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
  slug: "pand-bij-zwanenburgwal-254468-amsterdam",
  name: "Pand bij Zwanenburgwal (254468)",
  description: "De gevel aan de waterzijde is circa 5,96 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000774/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
