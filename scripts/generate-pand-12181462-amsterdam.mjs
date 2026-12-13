// Pand 12181462 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181462",
  origin: [122759.7,486205.1],
  groundHeight: 43.14,
  groundSamplePoints: [[-0.952,3.119],[-2.507,2.637],[0.603,3.601],[-1.263,4.121]],
  groundNapM: 0.15,
  parts: [
  {
    vertices: [
      [-3.664,0.864,-0.55],
      [2.555,2.793,-0.55],
      [3.633,-0.869,-0.55],
      [-2.538,-2.795,-0.55],
      [2.555,2.793,3.11],
      [-3.664,0.864,3.358],
      [3.633,-0.869,2.607],
      [-2.538,-2.795,2.852],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[2.557,2.793],[-3.662,0.865]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.44,0.666]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.535,-2.795],[3.636,-0.868]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.04,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181462-amsterdam",
  name: "Pand 12181462 (Amsterdam)",
  description: "Pand 12181462 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00101/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
