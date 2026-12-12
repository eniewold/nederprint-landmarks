// Pand bij Singelgracht (193727) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012193727",
  origin: [120389.79,486377.72],
  groundHeight: 43.726,
  groundSamplePoints: [[1.293,4.024],[3.971,-1.155]],
  groundNapM: 0.736,
  parts: [
  {
    vertices: [
      [-4.446,-4.123,-0.55],
      [-4.613,-3.79,-0.55],
      [-4.735,-3.849,-0.55],
      [-6.065,-1.251,-0.55],
      [4.562,4.189,-0.55],
      [6.062,1.254,-0.55],
      [6.062,1.254,3.364],
      [4.562,4.189,3.342],
      [-6.065,-1.251,3.364],
      [-4.735,-3.849,3.384],
      [-4.613,-3.79,3.383],
      [-4.446,-4.123,3.386],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [4,7,5],
      [6,5,7],
      [8,3,2],
      [2,9,8],
      [10,2,1],
      [2,10,9],
      [6,0,5],
      [0,6,11],
      [3,8,7],
      [7,4,3],
      [10,1,0],
      [0,11,10],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.966,1.443],[4.565,4.182]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.67,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.31,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-singelgracht-193727-amsterdam",
  name: "Pand bij Singelgracht (193727)",
  description: "De gevel aan de waterzijde is circa 3,08 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000723/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
