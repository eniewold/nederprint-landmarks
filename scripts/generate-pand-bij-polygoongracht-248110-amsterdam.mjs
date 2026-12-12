// Pand bij Polygoongracht (248110) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248110",
  origin: [128790.61,485370.31],
  groundHeight: 44.627,
  groundSamplePoints: [[-1.89,-2.139],[-1.498,-2.484],[-2.281,-1.795],[-2.583,-2.928]],
  groundNapM: 1.637,
  courts: 0,
  parts: [
  {
    vertices: [
      [0.207,1.812,-0.55],
      [1.772,0.444,-0.55],
      [-0.215,-1.818,-0.55],
      [-1.782,-0.44,-0.55],
      [1.772,0.444,2.614],
      [0.207,1.812,2.521],
      [-0.215,-1.818,2.6],
      [-1.782,-0.44,2.507],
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
    line: [[-1.781,-0.437],[-0.215,-1.814]],
    margin: 0.17,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.86,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-polygoongracht-248110-amsterdam",
  name: "Pand bij Polygoongracht (248110)",
  description: "De gevel aan de waterzijde is circa 2,09 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000612/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
