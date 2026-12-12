// Pand bij Prinsengracht (251800) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012251800",
  origin: [120686.86,487542.11],
  groundHeight: 44.21,
  groundSamplePoints: [[-0.731,-2.968],[2.473,-0.148]],
  groundNapM: 1.22,
  parts: [
  {
    vertices: [
      [1.227,1.592,2.852],
      [-1.019,1.716,2.852],
      [-1.211,-1.579,2.852],
      [1.026,-1.709,2.852],
      [1.026,-1.709,-0.55],
      [1.227,1.592,-0.55],
      [-1.019,1.716,-0.55],
      [-1.211,-1.579,-0.55],
    ],
    faces: [
      [2,3,1],
      [0,1,3],
      [3,4,0],
      [5,0,4],
      [1,0,5],
      [5,6,1],
      [6,7,2],
      [2,1,6],
      [7,4,3],
      [3,2,7],
      [4,7,6],
      [6,5,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.021,1.707],[-1.212,-1.588]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.17,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-prinsengracht-251800-amsterdam",
  name: "Pand bij Prinsengracht (251800)",
  description: "De gevel aan de waterzijde is circa 3,3 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001979/pano_0001_000290/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
