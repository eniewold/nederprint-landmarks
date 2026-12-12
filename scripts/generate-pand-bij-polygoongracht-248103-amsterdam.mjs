// Pand bij Polygoongracht (248103) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248103",
  origin: [128769.73,485385.45],
  groundHeight: 44.527,
  groundSamplePoints: [[-1.573,-1.797],[-1.004,-2.294],[-2.141,-1.299],[-2.264,-2.587]],
  groundNapM: 1.537,
  parts: [
  {
    vertices: [
      [1.828,-0.218,-0.55],
      [0.453,-1.78,-0.55],
      [-1.82,0.21,-0.55],
      [-0.445,1.77,-0.55],
      [0.453,-1.78,2.698],
      [1.828,-0.218,2.676],
      [-0.445,1.77,2.698],
      [-1.82,0.21,2.72],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.82,0.214],[0.453,-1.776]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.02,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-polygoongracht-248103-amsterdam",
  name: "Pand bij Polygoongracht (248103)",
  description: "De gevel aan de waterzijde is circa 3,02 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000609/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
