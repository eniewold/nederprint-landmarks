// Oostenburgergracht 183 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253666",
  origin: [123527.47,486761.31],
  groundHeight: 44.722,
  groundSamplePoints: [[-1.493,-3.019],[-2.622,-2.466],[-0.365,-3.573],[-1.956,-3.962]],
  groundNapM: 1.732,
  parts: [
  {
    vertices: [
      [1.355,-2.915,-0.55],
      [-3.159,-0.701,-0.55],
      [-1.403,2.911,-0.55],
      [3.162,0.693,-0.55],
      [1.355,-2.915,3.024],
      [3.162,0.693,3.207],
      [-1.403,2.911,2.948],
      [-3.159,-0.701,2.768],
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
    line: [[-3.156,-0.7],[1.358,-2.914]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.16,0.547]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.4,2.912],[-3.156,-0.7]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.16,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.358,-2.914],[3.166,0.694]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.37,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.166,0.694],[-1.4,2.912]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.31,0.552]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgergracht-183-amsterdam",
  name: "Oostenburgergracht 183 (Amsterdam)",
  description: "Oostenburgergracht 183 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01478/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004728?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
