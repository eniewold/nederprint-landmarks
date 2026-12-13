// Driehoekstraat 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176784",
  origin: [120702.36,488396.02],
  groundHeight: 43.851,
  groundSamplePoints: [[4.321,1.021],[4.565,-0.134],[4.078,2.177],[5.349,1.238]],
  groundNapM: 0.861,
  parts: [
  {
    vertices: [
      [-3.487,1.573,-0.55],
      [2.514,3.056,-0.55],
      [3.489,-1.564,-0.55],
      [-2.511,-3.047,-0.55],
      [2.514,3.056,3.349],
      [-3.487,1.573,3.318],
      [3.489,-1.564,3.328],
      [-2.511,-3.047,3.296],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.488,1.571],[-2.512,-3.05]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.62,0.511]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.488,-1.568],[2.513,3.053]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.65,0.511]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "driehoekstraat-17-amsterdam",
  name: "Driehoekstraat 17 (Amsterdam)",
  description: "Driehoekstraat 17 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00821/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003309?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
