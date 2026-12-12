// Pand bij De Rijpgracht (214198) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012214198",
  origin: [119312.64,487936.76],
  groundHeight: 43.398,
  groundSamplePoints: [[0.656,-2.926],[-0.148,-3.106],[1.46,-2.746],[0.886,-3.95]],
  groundNapM: 0.408,
  sourceNote: " Laag bijgebouw met een vereenvoudigde toegang.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.968,1.247,-0.55],
      [1.246,1.966,-0.55],
      [1.967,-1.248,-0.55],
      [-1.247,-1.97,-0.55],
      [1.967,-1.248,2.349],
      [1.246,1.966,2.353],
      [-1.247,-1.97,1.333],
      [-1.968,1.247,1.335],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,4],
      [4,2,1],
      [6,3,2],
      [2,4,6],
      [6,0,3],
      [0,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.247,-1.969],[1.968,-1.248]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.5614815510095303]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-de-rijpgracht-214198-amsterdam",
  name: "Pand bij De Rijpgracht (214198)",
  description: "De gevel aan de waterzijde is circa 3,29 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001952/pano_0000_000530/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
