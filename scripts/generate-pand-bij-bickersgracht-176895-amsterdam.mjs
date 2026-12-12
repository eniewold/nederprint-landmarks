// Pand bij Bickersgracht (176895) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176895",
  origin: [121021.4,488787.65],
  groundHeight: 43.069,
  groundSamplePoints: [[0.379,-4.495],[0.968,4.413]],
  groundNapM: 0.079,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.168,3.147,-0.55],
      [1.611,3.04,-0.55],
      [1.134,-3.182,-0.55],
      [-1.58,-3.029,-0.55],
      [1.576,2.563,-0.55],
      [-0.601,-3.085,-0.55],
      [-0.601,-3.085,4.584],
      [-0.601,-3.085,2.722],
      [1.576,2.563,1.305],
      [1.576,2.563,3.953],
      [-1.168,3.147,3.869],
      [-1.58,-3.029,4.571],
      [1.611,3.04,3.899],
      [1.134,-3.182,1.067],
    ],
    faces: [
      [4,2,5],
      [5,3,0],
      [0,1,4],
      [4,5,0],
      [8,9,7],
      [6,7,9],
      [10,0,3],
      [3,11,10],
      [7,3,5],
      [7,6,11],
      [3,7,11],
      [0,10,1],
      [12,1,10],
      [1,12,8],
      [8,4,1],
      [9,8,12],
      [13,5,2],
      [5,13,7],
      [4,8,13],
      [13,2,4],
      [11,6,10],
      [12,10,9],
      [9,10,6],
      [8,7,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.221,3.055],[-0.778,3.132]],
    margin: 0.16,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.26,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-bickersgracht-176895-amsterdam",
  name: "Pand bij Bickersgracht (176895)",
  description: "De gevel aan de waterzijde is circa 2,0 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000194/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
