// Witte Klok 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012119257",
  origin: [115146.04,485983.06],
  groundHeight: 42.284,
  groundSamplePoints: [[1.433,-4.486],[-0.086,-4.974],[2.951,-3.998],[1.754,-5.486]],
  groundNapM: -0.706,
  parts: [
  {
    vertices: [
      [-4.056,2.224,-0.55],
      [2.035,4.181,-0.55],
      [4.057,-2.218,-0.55],
      [-2.017,-4.17,-0.55],
      [-3.038,-0.969,-0.55],
      [3.044,0.987,-0.55],
      [-4.056,2.224,2.816],
      [-3.038,-0.969,5.101],
      [-2.017,-4.17,2.865],
      [2.035,4.181,2.809],
      [4.057,-2.218,2.855],
      [3.044,0.987,5.093],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [10,3,2],
      [3,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,11],
      [11,9,6],
      [7,8,10],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.017,-4.176],[4.057,-2.225]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.53,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "witte-klok-14-amsterdam",
  name: "Witte Klok 14",
  description: "De gevel aan de waterzijde is circa 6,38 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000385/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
