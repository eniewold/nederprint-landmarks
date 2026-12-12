// Pand bij Boerenwetering (217456) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012217456",
  origin: [120859.4,484247.27],
  groundHeight: 43.777,
  groundSamplePoints: [[-2.91,0.268],[-2.969,-0.366],[-2.851,0.903],[-3.956,0.366]],
  groundNapM: 0.787,
  parts: [
  {
    vertices: [
      [1.674,1.128,-0.55],
      [1.439,-1.412,-0.55],
      [-1.688,-1.121,-0.55],
      [-1.451,1.419,-0.55],
      [-1.451,1.419,2.873],
      [-1.688,-1.121,2.873],
      [1.674,1.128,2.865],
      [1.439,-1.412,2.864],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,4,6],
      [6,0,3],
      [4,3,2],
      [2,5,4],
      [7,2,1],
      [2,7,5],
      [0,6,7],
      [7,1,0],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.448,1.413],[-1.684,-1.126]],
    margin: 0.2,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.19,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-boerenwetering-217456-amsterdam",
  name: "Pand bij Boerenwetering (217456)",
  description: "De gevel aan de waterzijde is circa 2,55 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000052/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
