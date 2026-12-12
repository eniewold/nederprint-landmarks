// Pand bij Oostenburgervaart (180737) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180737",
  origin: [123731.49,486999.65],
  groundHeight: 44.034,
  groundSamplePoints: [[-2.116,2.13],[-1.45,2.791],[-2.782,1.469],[-2.856,2.876]],
  groundNapM: 1.044,
  parts: [
  {
    vertices: [
      [-0.159,-2.496,-0.55],
      [-2.498,-0.148,-0.55],
      [0.168,2.494,-0.55],
      [2.508,0.145,-0.55],
      [-0.159,-2.496,2.665],
      [2.508,0.145,2.654],
      [0.168,2.494,2.65],
      [-2.498,-0.148,2.661],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,0,3],
      [0,5,4],
      [2,6,3],
      [5,3,6],
      [1,7,6],
      [6,2,1],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.167,2.493],[-2.498,-0.15]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.97,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-oostenburgervaart-180737-amsterdam",
  name: "Pand bij Oostenburgervaart (180737)",
  description: "De gevel aan de waterzijde is circa 3,75 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/19/TMX7316010203-002049/pano_0000_000652/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
