// Veemarkt 88 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012235222",
  origin: [124366.66,486718.2],
  groundHeight: 43.758,
  groundSamplePoints: [[0.048,-3.869],[0.815,-3.86],[-0.72,-3.879],[0.06,-4.919]],
  groundNapM: 0.768,
  parts: [
  {
    vertices: [
      [-1.503,-2.529,-0.55],
      [-1.564,2.503,-0.55],
      [1.504,2.538,-0.55],
      [1.566,-2.492,-0.55],
      [-1.503,-2.529,4.049],
      [1.566,-2.492,4.039],
      [1.504,2.538,4.033],
      [-1.564,2.503,4.043],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,0,3],
      [0,5,4],
      [2,6,3],
      [5,3,6],
      [1,7,6],
      [6,2,1],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.503,-2.538],[1.566,-2.501]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.36,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.0,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-88-amsterdam",
  name: "Veemarkt 88",
  description: "De gevel aan de waterzijde is circa 3,07 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000223/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
