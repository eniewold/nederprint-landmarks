// Oudekerksplein 28 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178278",
  origin: [121685.49,487543.2],
  groundHeight: 44.326,
  groundSamplePoints: [[-2.324,-5.983],[-3.597,-5.846],[-1.052,-6.12],[-2.436,-7.027]],
  groundNapM: 1.336,
  parts: [
  {
    vertices: [
      [-4.725,-4.363,-0.55],
      [0.56,6.276,-0.55],
      [1.117,6.007,-0.55],
      [0.761,5.269,-0.55],
      [4.427,3.5,-0.55],
      [0.365,-4.911,-0.55],
      [1.317,5.001,-0.55],
      [-3.287,-4.518,-0.55],
      [0.761,5.269,12.758],
      [1.117,6.007,12.778],
      [1.317,5.001,14.454],
      [0.56,6.276,11.077],
      [-4.725,-4.363,10.433],
      [-3.287,-4.518,14.189],
      [4.427,3.5,14.549],
      [0.365,-4.911,14.315],
    ],
    faces: [
      [3,1,2],
      [5,6,4],
      [6,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [2,9,8],
      [8,3,2],
      [3,8,6],
      [10,6,8],
      [12,1,0],
      [1,12,11],
      [1,11,2],
      [9,2,11],
      [12,0,7],
      [7,13,12],
      [6,10,4],
      [14,4,10],
      [13,7,5],
      [5,15,13],
      [4,14,15],
      [15,5,4],
      [13,10,8],
      [8,9,11],
      [8,12,13],
      [12,8,11],
      [10,13,15],
      [15,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.725,-4.367],[0.365,-4.914]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.48,0.557],[4.56,6.5,0.557],[7.4,9.35,0.557],[10.25,12.19,0.557]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.83,
    sill: true,
    ledge: 4.0,
  },
  {
    line: [[4.426,3.497],[0.761,5.266]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.97,0.72],[5.05,7.36,0.58],[8.26,10.57,0.58],[11.47,13.77,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudekerksplein-28-amsterdam",
  name: "Oudekerksplein 28 (Amsterdam)",
  description: "Oudekerksplein 28 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track12_Sphere_00008/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004771?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
