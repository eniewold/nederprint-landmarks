// Admiraliteitstraat 58–72 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169168",
  origin: [123510.12,486849.88],
  groundHeight: 45.836,
  groundSamplePoints: [[5.18,-5.22],[8.286,-2.139],[2.073,-8.301],[5.919,-5.966]],
  groundNapM: 2.846,
  parts: [
  {
    vertices: [
      [1.978,10.422,-0.55],
      [10.438,1.899,-0.55],
      [-1.988,-10.424,-0.55],
      [-10.447,-1.901,-0.55],
      [10.438,1.899,11.044],
      [1.978,10.422,11.077],
      [-1.988,-10.424,11.009],
      [-10.447,-1.901,11.042],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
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
    line: [[1.982,10.424],[-10.444,-1.899]],
    margin: 0.44,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.57,0.661],[3.76,5.29,0.65],[6.3,7.83,0.65],[8.84,10.37,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.01,
    sill: false,
    ledge: 3.09,
  },
  {
    line: [[-1.984,-10.423],[10.442,1.9]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,2.56,0.661],[3.75,5.27,0.65],[6.28,7.81,0.65],[8.82,10.34,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiraliteitstraat-5872-amsterdam",
  name: "Admiraliteitstraat 58–72 (Amsterdam)",
  description: "Admiraliteitstraat 58–72 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01358/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001546?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
