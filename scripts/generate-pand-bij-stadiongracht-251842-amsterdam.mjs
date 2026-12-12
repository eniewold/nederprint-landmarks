// Pand bij Stadiongracht (251842) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012251842",
  origin: [118713.63,483883.6],
  groundHeight: 44.128,
  groundSamplePoints: [[-0.151,4.343],[-0.905,4.316],[0.604,4.369],[-0.187,5.392]],
  groundNapM: 1.138,
  parts: [
  {
    vertices: [
      [1.62,-2.961,-0.55],
      [-1.399,-3.067,-0.55],
      [-1.609,2.929,-0.55],
      [1.41,3.035,-0.55],
      [-1.399,-3.067,2.599],
      [1.62,-2.961,2.701],
      [1.41,3.035,2.721],
      [-1.609,2.929,2.619],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.405,3.046],[-1.613,2.941]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.96,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-stadiongracht-251842-amsterdam",
  name: "Pand bij Stadiongracht (251842)",
  description: "De gevel aan de waterzijde is circa 3,02 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001966/pano_0000_000243/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
