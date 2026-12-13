// Hazenstraat 52 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170139",
  origin: [120468.68,487038.71],
  groundHeight: 43.406,
  groundSamplePoints: [[3.707,1.622],[3.053,3.309],[4.361,-0.066],[4.686,2.001]],
  groundNapM: 0.416,
  parts: [
  {
    vertices: [
      [-3.845,2.108,-0.55],
      [1.14,4.496,-0.55],
      [3.756,-2.254,-0.55],
      [-0.992,-4.528,-0.55],
      [1.14,4.496,11.218],
      [-3.845,2.108,11.324],
      [3.756,-2.254,11.409],
      [-0.992,-4.528,11.51],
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
    line: [[3.756,-2.241],[1.14,4.509]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.1,0.557],[5.18,7.43,0.557],[8.33,10.58,0.557]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.22,
    sill: true,
    ledge: 4.62,
  },
  {
    line: [[-3.846,2.121],[-0.993,-4.516]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.13,0.556],[5.21,7.49,0.556],[8.39,10.67,0.556]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hazenstraat-52-amsterdam",
  name: "Hazenstraat 52 (Amsterdam)",
  description: "Hazenstraat 52 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track21_Sphere_00038/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003353?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
