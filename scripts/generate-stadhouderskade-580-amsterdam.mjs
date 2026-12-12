// Stadhouderskade 580 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012203635",
  origin: [121714.97,485659.9],
  groundHeight: 42.657,
  groundSamplePoints: [[-0.413,2.657],[0.4,2.79],[-1.225,2.524],[-0.582,3.693]],
  groundNapM: -0.333,
  parts: [
  {
    vertices: [
      [-1.82,1.048,-0.55],
      [1.43,1.578,-0.55],
      [1.829,-1.071,-0.55],
      [-1.421,-1.603,-0.55],
      [1.43,1.578,4.215],
      [-1.82,1.048,4.18],
      [1.829,-1.071,4.227],
      [-1.421,-1.603,4.192],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[1.43,1.59],[-1.82,1.059]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.51,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: 4.15,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "stadhouderskade-580-amsterdam",
  name: "Stadhouderskade 580",
  description: "De gevel aan de waterzijde is circa 3,29 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001968/pano_0000_000266/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
