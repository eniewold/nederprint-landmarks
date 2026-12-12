// Tweede Constantijn Huygensstraat 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012217800",
  origin: [119915.67,486462.88],
  groundHeight: 44.057,
  groundSamplePoints: [[-1.719,4.039],[-0.679,4.463],[-2.76,3.614],[-2.116,5.011]],
  groundNapM: 1.067,
  parts: [
  {
    vertices: [
      [0.999,3.7,-0.55],
      [3.29,-1.929,-0.55],
      [-0.999,-3.679,-0.55],
      [-3.29,1.951,-0.55],
      [-0.999,-3.679,2.834],
      [3.29,-1.929,2.817],
      [-3.29,1.951,2.842],
      [0.999,3.7,2.825],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,7],
      [7,0,3],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.871,3.637],[-3.29,1.94]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.15,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-constantijn-huygensstraat-1-amsterdam",
  name: "Tweede Constantijn Huygensstraat 1",
  description: "De gevel aan de waterzijde is circa 4,49 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001979/pano_0001_000130/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
