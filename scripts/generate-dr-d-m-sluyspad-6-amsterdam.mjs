// Dr. D.M. Sluyspad 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182571",
  origin: [122287.09,486682.73],
  groundHeight: 42.844,
  groundSamplePoints: [[1.443,-4.497]],
  groundNapM: -0.146,
  parts: [
  {
    vertices: [
      [-4.385,-2.021,-0.55],
      [-2.3,0.133,-0.55],
      [1.835,4.482,-0.55],
      [4.376,2.051,-0.55],
      [-1.844,-4.45,-0.55],
      [-2.3,0.133,6.097],
      [-4.385,-2.021,6.094],
      [-1.844,-4.45,6.055],
      [1.835,4.482,6.106],
      [4.376,2.051,6.068],
    ],
    faces: [
      [1,2,3],
      [1,4,0],
      [4,1,3],
      [6,1,0],
      [1,6,5],
      [7,0,4],
      [0,7,6],
      [5,2,1],
      [2,5,8],
      [2,8,9],
      [9,3,2],
      [3,9,7],
      [7,4,3],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.834,4.468],[-4.386,-2.034]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.41,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.05,
    sill: false,
    ledge: 3.27,
  },
  {
    line: [[-4.386,-2.034],[-1.846,-4.464]],
    margin: 0.28,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.74,0.65],[3.93,5.38,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "dr-d-m-sluyspad-6-amsterdam",
  name: "Dr. D.M. Sluyspad 6",
  description: "De gevel aan de waterzijde is circa 9,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000687/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
