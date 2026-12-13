// Palmdwarsstraat 42 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172544",
  origin: [120717.93,488278.72],
  groundHeight: 43.557,
  groundSamplePoints: [[-4.124,-0.988],[-4.581,0.813],[-3.667,-2.789],[-5.142,-1.246]],
  groundNapM: 0.567,
  parts: [
  {
    vertices: [
      [3.728,-2.977,-0.55],
      [-1.901,-4.247,-0.55],
      [-3.729,2.958,-0.55],
      [1.89,4.304,-0.55],
      [-1.901,-4.247,10.101],
      [3.728,-2.977,10.084],
      [1.89,4.304,10.057],
      [-3.729,2.958,10.074],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[3.727,-2.989],[1.889,4.292]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.13,0.575],[4.32,6.35,0.575],[7.36,9.38,0.575]],
    depth: 0.41,
    arch: 0,
    crown: 10.02,
    sill: false,
    ledge: 3.65,
  },
  {
    line: [[-3.729,2.946],[-1.902,-4.258]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.13,0.57],[4.32,6.35,0.57],[7.36,9.4,0.57]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmdwarsstraat-42-amsterdam",
  name: "Palmdwarsstraat 42 (Amsterdam)",
  description: "Palmdwarsstraat 42 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01164/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004797?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
