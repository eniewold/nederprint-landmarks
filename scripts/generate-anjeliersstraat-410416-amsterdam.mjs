// Anjeliersstraat 410–416 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170174",
  origin: [120461.87,487816.68],
  groundHeight: 44.052,
  groundSamplePoints: [[-3.941,-1.385],[-4.659,0.675],[-3.223,-3.445],[-4.933,-1.731]],
  groundNapM: 1.062,
  parts: [
  {
    vertices: [
      [-4.1,3.169,-0.55],
      [1.263,5.036,-0.55],
      [4.081,-3.222,-0.55],
      [-1.226,-5.071,-0.55],
      [-1.383,4.114,-0.55],
      [1.513,-4.116,-0.55],
      [-1.383,4.114,19.577],
      [-4.1,3.169,14.812],
      [1.263,5.036,15.037],
      [-1.226,-5.071,14.802],
      [1.513,-4.116,19.607],
      [4.081,-3.222,15.202],
    ],
    faces: [
      [3,0,4],
      [4,1,2],
      [5,3,4],
      [4,2,5],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [7,9,10],
      [10,6,7],
      [8,6,11],
      [10,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.23,-5.06],[4.077,-3.211]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.04,0.603],[4.23,6.25,0.603],[7.26,9.29,0.603],[10.3,12.32,0.603],[13.33,15.36,0.603]],
    depth: 0.41,
    arch: 0,
    crown: 16.0,
    sill: false,
    ledge: 3.56,
    top: {"center":2.81,"width":4.54,"peak":19.46,"eave":15.85,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.103,3.179],[-1.23,-5.06]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.96,0.521],[4.15,6.11,0.521],[7.12,9.07,0.521],[10.08,12.04,0.521],[13.05,15.0,0.521]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "anjeliersstraat-410416-amsterdam",
  name: "Anjeliersstraat 410–416 (Amsterdam)",
  description: "Anjeliersstraat 410–416 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01105/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002718?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
