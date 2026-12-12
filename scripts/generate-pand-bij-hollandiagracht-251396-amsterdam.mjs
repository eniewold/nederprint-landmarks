// Pand bij Hollandiagracht (251396) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012251396",
  origin: [129357.27,484664.86],
  groundHeight: 44.127,
  groundSamplePoints: [[-1.327,-1.507],[-2.076,-0.848],[-0.578,-2.166],[-2.02,-2.295]],
  groundNapM: 1.137,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.937,-0.817,-0.55],
      [1.064,-1.811,-0.55],
      [-1.934,0.827,-0.55],
      [-1.06,1.819,-0.55],
      [1.064,-1.811,2.9],
      [1.937,-0.817,3.034],
      [-1.06,1.819,3.02],
      [-1.934,0.827,2.886],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.934,0.825],[1.063,-1.811]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.26,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-hollandiagracht-251396-amsterdam",
  name: "Pand bij Hollandiagracht (251396)",
  description: "De gevel aan de waterzijde is circa 3,99 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
