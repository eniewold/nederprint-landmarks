// Haarlemmerplein 46 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177060",
  origin: [120693.8,488722.22],
  groundHeight: 44.136,
  groundSamplePoints: [[-2.799,-6.906],[-1.455,-7.455],[-4.143,-6.357],[-3.196,-7.878]],
  groundNapM: 1.146,
  parts: [
  {
    vertices: [
      [0.401,-6.752,-0.55],
      [-4.976,-4.556,-0.55],
      [-0.329,6.761,-0.55],
      [4.951,4.642,-0.55],
      [0.792,6.311,-0.55],
      [0.913,-5.472,-0.55],
      [-3.702,-5.076,-0.55],
      [4.951,4.642,17.793],
      [0.792,6.311,15.59],
      [0.792,6.311,17.841],
      [-3.197,-3.797,15.596],
      [-3.197,-3.797,17.921],
      [-4.976,-4.556,15.608],
      [-3.702,-5.076,13.755],
      [-3.702,-5.076,15.597],
      [-3.48,-4.51,15.597],
      [-0.329,6.761,15.6],
      [0.913,-5.472,17.873],
      [0.401,-6.752,13.698],
    ],
    faces: [
      [4,3,5],
      [5,0,6],
      [4,1,2],
      [6,4,5],
      [1,4,6],
      [8,9,7],
      [3,4,8],
      [8,7,3],
      [9,8,10],
      [10,11,9],
      [13,1,6],
      [13,14,12],
      [1,13,12],
      [13,15,14],
      [11,10,15],
      [16,2,1],
      [1,12,16],
      [3,7,5],
      [17,5,7],
      [5,17,18],
      [18,0,5],
      [18,6,0],
      [6,18,13],
      [2,16,8],
      [8,4,2],
      [7,9,11],
      [11,17,7],
      [15,18,17],
      [17,11,15],
      [18,15,13],
      [15,10,12],
      [12,14,15],
      [8,16,10],
      [12,10,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.977,-4.558],[0.4,-6.754]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.89,0.619],[4.08,5.96,0.619],[6.97,8.85,0.619],[9.86,11.74,0.619],[12.75,14.63,0.619]],
    depth: 0.41,
    arch: 0,
    crown: 15.27,
    sill: false,
    ledge: 3.41,
  },
  {
    line: [[4.949,4.639],[-0.331,6.759]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.95,0.609],[4.14,6.07,0.609],[7.08,9.02,0.609],[10.03,11.97,0.609],[12.98,14.92,0.609]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerplein-46-amsterdam",
  name: "Haarlemmerplein 46 (Amsterdam)",
  description: "Haarlemmerplein 46 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track05_Sphere_00005/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003782?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
