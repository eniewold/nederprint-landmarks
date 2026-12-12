// Pand bij Noordelijke Singel (224676) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012224676",
  origin: [121826.2,491325.91],
  groundHeight: 44.188,
  groundSamplePoints: [[5.567,-1.606],[5.415,-2.133],[5.72,-1.079],[4.558,-1.315]],
  groundNapM: 1.198,
  courts: 0,
  parts: [
  {
    vertices: [
      [3.567,0.129,-0.55],
      [2.957,-1.979,-0.55],
      [-3.575,-0.091,-0.55],
      [-2.966,2.017,-0.55],
      [3.567,0.129,2.563],
      [-2.966,2.017,2.685],
      [-3.575,-0.091,2.8],
      [2.957,-1.979,2.678],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [3,5,4],
      [4,0,3],
      [5,3,2],
      [2,6,5],
      [7,2,1],
      [2,7,6],
      [0,4,1],
      [7,1,4],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.957,-1.994],[3.566,0.114]],
    margin: 0.18,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.93,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-noordelijke-singel-224676-amsterdam",
  name: "Pand bij Noordelijke Singel (224676)",
  description: "De gevel aan de waterzijde is circa 2,19 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
