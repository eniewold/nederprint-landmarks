// Pand bij Polygoongracht (248102) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248102",
  origin: [128699.12,485447.58],
  groundHeight: 44.624,
  groundSamplePoints: [[-1.591,-1.774],[-2.148,-1.272],[-1.034,-2.276],[-2.294,-2.554]],
  groundNapM: 1.634,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.802,0.23,-0.55],
      [-0.431,1.775,-0.55],
      [1.811,-0.257,-0.55],
      [0.427,-1.778,-0.55],
      [-0.431,1.775,2.689],
      [-1.802,0.23,2.651],
      [1.811,-0.257,2.68],
      [0.427,-1.778,2.643],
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
    line: [[-1.802,0.233],[0.427,-1.775]],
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
  slug: "pand-bij-polygoongracht-248102-amsterdam",
  name: "Pand bij Polygoongracht (248102)",
  description: "De gevel aan de waterzijde is circa 3,0 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000600/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
