// Pand bij Polygoongracht (248112) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248112",
  origin: [128698.88,485451.14],
  groundHeight: 44.653,
  groundSamplePoints: [[-1.879,-2.057],[-1.493,-2.414],[-2.264,-1.699],[-2.592,-2.827]],
  groundNapM: 1.663,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.66,0.494,-0.55],
      [1.493,0.32,-0.55],
      [1.595,0.214,-0.55],
      [-0.191,-1.785,-0.55],
      [-1.787,-0.414,-0.55],
      [0.226,1.791,-0.55],
      [1.66,0.494,2.503],
      [0.226,1.791,2.493],
      [-0.191,-1.785,2.518],
      [1.595,0.214,2.505],
      [1.493,0.32,2.504],
      [-1.787,-0.414,2.508],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [5,7,0],
      [6,0,7],
      [2,9,3],
      [8,3,9],
      [1,10,2],
      [9,2,10],
      [7,5,4],
      [4,11,7],
      [11,4,3],
      [3,8,11],
      [0,6,1],
      [10,1,6],
      [8,9,10],
      [7,11,10],
      [10,6,7],
      [8,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.732,-0.352],[-0.19,-1.781]],
    margin: 0.17,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-polygoongracht-248112-amsterdam",
  name: "Pand bij Polygoongracht (248112)",
  description: "De gevel aan de waterzijde is circa 2,1 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000600/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
