// Haarlemmer Houttuinen 491 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173019",
  origin: [120843.99,488616.28],
  groundHeight: 45.288,
  groundSamplePoints: [[4.448,4.778],[3.501,5.656],[5.394,3.901],[5.162,5.548]],
  groundNapM: 2.298,
  parts: [
  {
    vertices: [
      [-1.514,-5.34,-0.55],
      [-5.187,-1.815,-0.55],
      [1.637,5.547,-0.55],
      [5.423,2.036,-0.55],
      [-5.187,-1.815,12.15],
      [-1.514,-5.34,12.154],
      [5.423,2.036,12.126],
      [1.637,5.547,12.122],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.423,2.033],[1.637,5.544]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.84,0.561],[4.03,5.83,0.561],[6.84,8.64,0.561],[9.65,11.44,0.561]],
    depth: 0.41,
    arch: 0,
    crown: 12.08,
    sill: false,
    ledge: 3.36,
  },
  {
    line: [[-5.429,-2.079],[-1.681,-5.521]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.85,0.553],[4.04,5.84,0.553],[6.85,8.66,0.553],[9.67,11.47,0.553]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmer-houttuinen-491-amsterdam",
  name: "Haarlemmer Houttuinen 491 (Amsterdam)",
  description: "Haarlemmer Houttuinen 491 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track52_Sphere_00070/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003779?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
