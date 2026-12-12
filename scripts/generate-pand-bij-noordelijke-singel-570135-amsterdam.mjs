// Pand bij Noordelijke Singel (570135) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012570135",
  origin: [121907.81,491357.73],
  groundHeight: 42.869,
  groundSamplePoints: [[-2.509,0.65],[-2.742,-0.263],[-2.276,1.564],[-3.526,0.91]],
  groundNapM: -0.121,
  sourceNote: " Laag bijgebouw met een vereenvoudigde toegang.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.666,-1.495,-0.55],
      [-0.735,2.158,-0.55],
      [1.692,1.496,-0.55],
      [0.698,-2.14,-0.55],
      [-0.735,2.158,2.818],
      [-1.666,-1.495,2.808],
      [1.692,1.496,2.806],
      [0.698,-2.14,2.796],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.735,2.143],[-1.667,-1.51]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.49071388440100394]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-noordelijke-singel-570135-amsterdam",
  name: "Pand bij Noordelijke Singel (570135)",
  description: "De gevel aan de waterzijde is circa 3,77 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/05/TMX7316010203-000353/pano_0000_000313/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
