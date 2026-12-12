// Pand bij Boerenwetering (250790) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012250790",
  origin: [120894.94,483900.61],
  groundHeight: 43.601,
  groundSamplePoints: [[-3.411,0.291],[-3.681,-2.748],[-3.141,3.329],[-4.457,0.384]],
  groundNapM: 0.611,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.529,6.254,-0.55],
      [2.611,5.907,-0.55],
      [1.529,-6.246,-0.55],
      [-2.611,-5.901,-0.55],
      [-0.867,-6.046,-0.55],
      [0.289,6.101,-0.55],
      [0.289,6.101,2.648],
      [-1.529,6.254,2.676],
      [2.611,5.907,8.597],
      [0.289,6.101,8.637],
      [-2.611,-5.901,2.671],
      [-0.867,-6.046,2.644],
      [1.529,-6.246,8.18],
      [-0.867,-6.046,8.221],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,6],
      [6,5,0],
      [6,9,8],
      [1,5,6],
      [6,8,1],
      [10,0,3],
      [0,10,7],
      [11,3,4],
      [3,11,10],
      [1,8,12],
      [12,2,1],
      [11,4,2],
      [11,12,13],
      [12,11,2],
      [13,6,11],
      [6,13,9],
      [7,10,11],
      [11,6,7],
      [12,8,9],
      [9,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.526,6.248],[-2.607,-5.906]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,1.99,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-boerenwetering-250790-amsterdam",
  name: "Pand bij Boerenwetering (250790)",
  description: "De gevel aan de waterzijde is circa 12,2 m breed. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
