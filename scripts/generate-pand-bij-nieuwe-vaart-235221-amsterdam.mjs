// Pand bij Nieuwe Vaart (235221) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012235221",
  origin: [124357.02,486718.61],
  groundHeight: 43.913,
  groundSamplePoints: [[-0.005,-3.113],[0.598,-3.113],[-0.608,-3.114],[-0.005,-4.163]],
  groundNapM: 0.923,
  parts: [
  {
    vertices: [
      [1.2,-1.754,-0.55],
      [-1.212,-1.754,-0.55],
      [-1.207,1.772,-0.55],
      [1.207,1.774,-0.55],
      [1.2,-1.754,2.452],
      [1.207,1.774,2.468],
      [-1.207,1.772,2.66],
      [-1.212,-1.754,2.643],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,5],
      [5,3,2],
      [7,2,1],
      [2,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.212,-1.764],[1.201,-1.763]],
    margin: 0.19,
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
  slug: "pand-bij-nieuwe-vaart-235221-amsterdam",
  name: "Pand bij Nieuwe Vaart (235221)",
  description: "De gevel aan de waterzijde is circa 2,41 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000222/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
