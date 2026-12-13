// Utrechtsedwarsstraat 102 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182342",
  origin: [121827.29,486077.51],
  groundHeight: 44.642,
  groundSamplePoints: [[2.19,-7.061],[1.028,-7.421],[3.352,-6.7],[2.502,-8.064]],
  groundNapM: 1.652,
  parts: [
  {
    vertices: [
      [4.115,-5.048,-0.55],
      [-0.534,-6.491,-0.55],
      [-4.085,5.145,-0.55],
      [0.518,6.455,-0.55],
      [-0.534,-6.491,12.639],
      [4.115,-5.048,12.717],
      [0.518,6.455,12.979],
      [-4.085,5.145,12.905],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[0.517,6.454],[-4.086,5.144]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.21,0.519],[4.41,6.37,0.519],[7.63,9.59,0.519],[10.41,12.37,0.519]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.87,
    sill: true,
    ledge: 4.01,
  },
  {
    line: [[-0.534,-6.493],[4.114,-5.05]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.41,0.528],[4.49,6.39,0.528],[7.29,9.19,0.528],[10.09,11.99,0.528]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsedwarsstraat-102-amsterdam",
  name: "Utrechtsedwarsstraat 102 (Amsterdam)",
  description: "Utrechtsedwarsstraat 102 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00015/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
