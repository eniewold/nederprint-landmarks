// Pand bij Prinsengracht (177300) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177300",
  origin: [120926.51,488093.93],
  groundHeight: 44.582,
  groundSamplePoints: [[3.045,-1.927],[3.412,-1.345],[2.678,-2.509],[3.933,-2.487]],
  groundNapM: 1.592,
  parts: [
  {
    vertices: [
      [-2.634,0.038,-0.55],
      [-1.194,2.383,-0.55],
      [2.637,-0.031,-0.55],
      [1.168,-2.358,-0.55],
      [-1.194,2.383,3.378],
      [-2.634,0.038,3.368],
      [2.637,-0.031,3.376],
      [1.168,-2.358,3.367],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.169,-2.371],[2.637,-0.043]],
    margin: 0.22,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.69,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: 3.33,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-prinsengracht-177300-amsterdam",
  name: "Pand bij Prinsengracht (177300)",
  description: "De gevel aan de waterzijde is circa 2,75 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00570/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
