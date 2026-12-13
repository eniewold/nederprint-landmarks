// Voetboogstraat 33 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176126",
  origin: [121206.34,486784.14],
  groundHeight: 43.878,
  groundSamplePoints: [[-4.072,-2.067],[-3.76,-2.674],[-4.385,-1.459],[-5.006,-2.547]],
  groundNapM: 0.888,
  parts: [
  {
    vertices: [
      [2.272,2.67,-0.55],
      [3.496,0.265,-0.55],
      [-2.245,-2.659,-0.55],
      [-3.496,-0.23,-0.55],
      [3.496,0.265,7.054],
      [2.272,2.67,9.888],
      [-2.245,-2.659,7.499],
      [-3.496,-0.23,10.37],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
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
    line: [[-3.497,-0.234],[-2.247,-2.664]],
    margin: 0.42,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.4,0.72],[5.48,7.57,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "voetboogstraat-33-amsterdam",
  name: "Voetboogstraat 33 (Amsterdam)",
  description: "Voetboogstraat 33 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/13/TMX7316010203-002932/pano_0003_000026/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005304?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
