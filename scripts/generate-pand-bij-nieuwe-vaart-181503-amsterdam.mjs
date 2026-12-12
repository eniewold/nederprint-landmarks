// Pand bij Nieuwe Vaart (181503) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181503",
  origin: [123385.1,486694.76],
  groundHeight: 44.566,
  groundSamplePoints: [[5.036,8.425],[3.614,9.265],[6.458,7.585],[5.57,9.329]],
  groundNapM: 1.576,
  sourceNote: " Laag bijgebouw met een vereenvoudigde toegang.",
  courts: 0,
  parts: [
  {
    vertices: [
      [1.537,8.987,-0.55],
      [7.19,5.582,-0.55],
      [-1.534,-8.99,-0.55],
      [-7.189,-5.587,-0.55],
      [-1.534,-8.99,2.361],
      [7.19,5.582,2.346],
      [-7.189,-5.587,2.421],
      [1.537,8.987,2.406],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [4,3,2],
      [3,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.194,5.583],[1.506,8.942]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.28005810263833647]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-181503-amsterdam",
  name: "Pand bij Nieuwe Vaart (181503)",
  description: "De gevel aan de waterzijde is circa 6,61 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
