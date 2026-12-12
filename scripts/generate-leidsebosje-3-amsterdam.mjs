// Leidsebosje 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249471",
  origin: [120536.66,486222.17],
  groundHeight: 44.204,
  groundSamplePoints: [[2.871,-0.151],[2.913,0.601],[2.83,-0.902],[3.92,-0.209]],
  groundNapM: 1.214,
  parts: [
  {
    vertices: [
      [1.437,-1.574,-0.55],
      [-1.6,-1.428,-0.55],
      [-1.434,1.579,-0.55],
      [1.603,1.433,-0.55],
      [1.437,-1.574,2.84],
      [1.603,1.433,2.894],
      [-1.434,1.579,2.633],
      [-1.6,-1.428,2.579],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,3],
      [5,3,6],
      [7,2,1],
      [2,7,6],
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
    line: [[1.441,-1.58],[1.606,1.426]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.15,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsebosje-3-amsterdam",
  name: "Leidsebosje 3",
  description: "De gevel aan de waterzijde is circa 3,01 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000701/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
