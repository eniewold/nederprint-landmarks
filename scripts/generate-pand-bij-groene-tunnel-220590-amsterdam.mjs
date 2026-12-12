// Pand bij Groene Tunnel (220590) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012220590",
  origin: [128504.98,485090.23],
  groundHeight: 46.641,
  groundSamplePoints: [[2.581,2.932],[2.826,2.717]],
  groundNapM: 3.651,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.182,-1.497,-0.55],
      [1.201,2.345,-0.55],
      [2.179,1.484,-0.55],
      [-1.205,-2.358,-0.55],
      [1.201,2.345,2.54],
      [-2.182,-1.497,2.658],
      [2.179,1.484,2.538],
      [-1.205,-2.358,2.657],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.943,2.052],[-1.924,-1.204]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.89,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-groene-tunnel-220590-amsterdam",
  name: "Pand bij Groene Tunnel (220590)",
  description: "De gevel aan de waterzijde is circa 4,34 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000450/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
