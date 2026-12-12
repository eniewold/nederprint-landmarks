// Pand bij Binnenamstel (183109) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183109",
  origin: [121995.9,486142.44],
  groundHeight: 43.384,
  groundSamplePoints: [[2.255,0.691],[2.071,1.293],[2.438,0.088]],
  groundNapM: 0.394,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.323,0.911,-0.55],
      [0.595,1.504,-0.55],
      [0.99,0.206,-0.55],
      [-0.929,-0.38,-0.55],
      [0.595,1.504,3.335],
      [-1.323,0.911,3.094],
      [0.99,0.206,3.328],
      [-0.929,-0.38,3.086],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.862,-0.359],[0.923,0.185]],
    margin: 0.15,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.49,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-binnenamstel-183109-amsterdam",
  name: "Pand bij Binnenamstel (183109)",
  description: "De gevel aan de waterzijde is circa 1,87 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001984/pano_0000_000433/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
