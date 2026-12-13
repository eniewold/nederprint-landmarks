// Weteringschans 76 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179453",
  origin: [121387.12,485827.99],
  groundHeight: 44.34,
  groundSamplePoints: [[0.827,8.103],[2.424,7.919],[-0.769,8.286],[0.947,9.146]],
  groundNapM: 1.35,
  parts: [
  {
    vertices: [
      [-2.518,7.131,-0.55],
      [3.886,6.486,-0.55],
      [2.506,-7.135,-0.55],
      [-3.883,-6.493,-0.55],
      [3.886,6.486,15.978],
      [-2.518,7.131,16.097],
      [2.506,-7.135,15.909],
      [-3.883,-6.493,16.027],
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
    line: [[3.866,6.395],[-2.519,7.128]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.48,0.661],[4.56,6.57,0.58],[7.47,9.49,0.58],[10.39,12.4,0.58],[13.3,15.32,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.96,
    sill: true,
    ledge: 4.0,
  },
  {
    line: [[-3.883,-6.495],[2.506,-7.137]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.46,0.661],[4.54,6.54,0.58],[7.44,9.45,0.58],[10.35,12.35,0.58],[13.25,15.25,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-76-amsterdam",
  name: "Weteringschans 76 (Amsterdam)",
  description: "Weteringschans 76 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01386/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004862?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
