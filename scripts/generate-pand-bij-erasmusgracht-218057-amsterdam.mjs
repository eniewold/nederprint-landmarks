// Pand bij Erasmusgracht (218057) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012218057",
  origin: [118796.75,487831.49],
  groundHeight: 43.727,
  groundSamplePoints: [[0.427,-2.312],[-0.311,-2.447],[1.164,-2.178],[0.615,-3.345]],
  groundNapM: 0.737,
  parts: [
  {
    vertices: [
      [-1.651,0.705,-0.55],
      [1.302,1.244,-0.55],
      [1.66,-0.722,-0.55],
      [-1.291,-1.261,-0.55],
      [1.302,1.244,3.869],
      [-1.651,0.705,3.86],
      [1.66,-0.722,2.424],
      [-1.291,-1.261,2.415],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.292,-1.254],[1.66,-0.715]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.13,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-erasmusgracht-218057-amsterdam",
  name: "Pand bij Erasmusgracht (218057)",
  description: "De gevel aan de waterzijde is circa 3,0 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_11_49_44_00991/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
