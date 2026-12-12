// Pand bij Stadiongracht (218286) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012218286",
  origin: [118695.47,483881.9],
  groundHeight: 43.97,
  groundSamplePoints: [[-0.576,4.329],[0.172,4.429],[-1.325,4.229],[-0.715,5.37]],
  groundNapM: 0.98,
  parts: [
  {
    vertices: [
      [1.903,-2.797,-0.55],
      [-1.091,-3.196,-0.55],
      [-1.889,2.78,-0.55],
      [1.103,3.18,-0.55],
      [-1.091,-3.196,2.777],
      [1.903,-2.797,2.79],
      [1.103,3.18,2.781],
      [-1.889,2.78,2.768],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.099,3.191],[-1.894,2.791]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.09,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-stadiongracht-218286-amsterdam",
  name: "Pand bij Stadiongracht (218286)",
  description: "De gevel aan de waterzijde is circa 3,02 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001966/pano_0000_000241/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
