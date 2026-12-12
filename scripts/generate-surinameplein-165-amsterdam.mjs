// Surinameplein 165 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012106762",
  origin: [118372.94,485675.57],
  groundHeight: 44.168,
  groundSamplePoints: [[-3.241,-0.02],[-3.247,1.631],[-3.235,-1.671],[-4.291,-0.024]],
  groundNapM: 1.178,
  parts: [
  {
    vertices: [
      [-1.899,3.278,-0.55],
      [1.885,3.311,-0.55],
      [1.912,-3.292,-0.55],
      [-1.873,-3.326,-0.55],
      [1.885,3.311,3.144],
      [-1.899,3.278,3.244],
      [1.912,-3.292,3.162],
      [-1.873,-3.326,3.262],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.904,3.287],[-1.878,-3.316]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.56,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "surinameplein-165-amsterdam",
  name: "Surinameplein 165",
  description: "De gevel aan de waterzijde is circa 6,6 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/05/11/TMX7316010203-001701/pano_0000_002807/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
