// Pand 12178979 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178979",
  origin: [121732.68,486414.01],
  groundHeight: 43.712,
  groundSamplePoints: [[0.922,-3.147],[-0.174,-3.456],[2.018,-2.838],[1.207,-4.157]],
  groundNapM: 0.722,
  parts: [
  {
    vertices: [
      [2.749,-1.24,-0.55],
      [-1.635,-2.478,-0.55],
      [-2.746,1.198,-0.55],
      [1.602,2.461,-0.55],
      [-1.635,-2.478,2.774],
      [2.749,-1.24,2.71],
      [1.602,2.461,2.889],
      [-2.746,1.198,2.951],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.637,-2.466],[2.748,-1.229]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.07,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178979-amsterdam",
  name: "Pand 12178979 (Amsterdam)",
  description: "Pand 12178979 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
