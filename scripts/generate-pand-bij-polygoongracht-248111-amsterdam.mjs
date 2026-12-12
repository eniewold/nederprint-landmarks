// Pand bij Polygoongracht (248111) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248111",
  origin: [128779.2,485377.14],
  groundHeight: 44.511,
  groundSamplePoints: [[-1.584,-1.788],[-1.018,-2.288],[-2.15,-1.289],[-2.279,-2.576]],
  groundNapM: 1.521,
  parts: [
  {
    vertices: [
      [1.816,-0.218,-0.55],
      [0.441,-1.778,-0.55],
      [-1.824,0.219,-0.55],
      [-0.447,1.779,-0.55],
      [0.441,-1.778,2.716],
      [1.816,-0.218,2.744],
      [-0.447,1.779,2.701],
      [-1.824,0.219,2.674],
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
    line: [[-1.823,0.223],[0.441,-1.775]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.01,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-polygoongracht-248111-amsterdam",
  name: "Pand bij Polygoongracht (248111)",
  description: "De gevel aan de waterzijde is circa 3,02 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000611/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
