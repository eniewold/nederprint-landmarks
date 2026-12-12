// Pand bij Nieuwe Vaart (200524) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012200524",
  origin: [125012.08,486716.6],
  groundHeight: 43.461,
  groundSamplePoints: [[-2.414,-1.116],[2.45,-1.02]],
  groundNapM: 0.471,
  parts: [
  {
    vertices: [
      [-1.117,2.109,-0.55],
      [1.047,2.172,-0.55],
      [1.12,-2.108,-0.55],
      [-1.044,-2.154,-0.55],
      [1.047,2.172,3.347],
      [-1.117,2.109,3.342],
      [1.12,-2.108,3.33],
      [-1.044,-2.154,3.324],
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
    line: [[-1.046,-2.158],[1.118,-2.113]],
    margin: 0.17,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.65,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-200524-amsterdam",
  name: "Pand bij Nieuwe Vaart (200524)",
  description: "De gevel aan de waterzijde is circa 2,16 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000287/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
