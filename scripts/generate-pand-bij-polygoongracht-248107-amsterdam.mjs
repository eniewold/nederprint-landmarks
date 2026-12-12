// Pand bij Polygoongracht (248107) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248107",
  origin: [128731.89,485418.73],
  groundHeight: 44.637,
  groundSamplePoints: [[-1.574,-1.792],[-1.005,-2.293],[-2.143,-1.291],[-2.268,-2.58]],
  groundNapM: 1.647,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.821,0.219,-0.55],
      [-0.445,1.779,-0.55],
      [1.825,-0.218,-0.55],
      [0.456,-1.784,-0.55],
      [-0.445,1.779,2.59],
      [-1.821,0.219,2.626],
      [1.825,-0.218,2.616],
      [0.456,-1.784,2.651],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.82,0.223],[0.456,-1.78]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.95,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-polygoongracht-248107-amsterdam",
  name: "Pand bij Polygoongracht (248107)",
  description: "De gevel aan de waterzijde is circa 3,03 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000604/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
