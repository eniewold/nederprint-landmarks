// Pand bij Nieuwe Prinsengracht (181279) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181279",
  origin: [122541.0,486384.67],
  groundHeight: 45.17,
  groundSamplePoints: [[5.589,0.717],[6.598,1.007]],
  groundNapM: 2.18,
  parts: [
  {
    vertices: [
      [-4.533,0.478,-0.55],
      [3.577,2.819,-0.55],
      [4.526,-0.478,-0.55],
      [-3.584,-2.817,-0.55],
      [0.506,1.933,-0.55],
      [0.903,-1.523,-0.55],
      [3.577,2.819,3.64],
      [0.506,1.933,3.601],
      [0.506,1.933,3.641],
      [4.526,-0.478,2.678],
      [-4.533,0.478,3.76],
      [0.903,-1.523,3.639],
      [0.903,-1.523,2.679],
      [0.522,1.794,3.602],
      [-3.584,-2.817,3.781],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [7,8,6],
      [1,4,7],
      [7,6,1],
      [1,6,9],
      [9,2,1],
      [0,10,7],
      [7,4,0],
      [12,13,11],
      [8,7,13],
      [10,0,3],
      [3,14,10],
      [9,5,2],
      [5,9,12],
      [12,3,5],
      [12,11,14],
      [3,12,14],
      [6,8,13],
      [12,9,13],
      [6,13,9],
      [7,10,13],
      [11,13,10],
      [14,11,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.58,-2.82],[4.529,-0.481]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.15,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.529,-0.481],[3.58,2.816]],
    margin: 0.27,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.23,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-prinsengracht-181279-amsterdam",
  name: "Pand bij Nieuwe Prinsengracht (181279)",
  description: "De gevel aan de waterzijde is circa 8,44 m breed. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000994/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
