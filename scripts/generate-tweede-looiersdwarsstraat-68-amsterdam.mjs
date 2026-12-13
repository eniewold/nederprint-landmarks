// Tweede Looiersdwarsstraat 6–8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174556",
  origin: [120429.11,486910.64],
  groundHeight: 43.416,
  groundSamplePoints: [[3.116,1.525],[2.157,3.492],[4.075,-0.442],[4.06,1.986]],
  groundNapM: 0.426,
  parts: [
  {
    vertices: [
      [0.028,-4.878,-0.55],
      [-3.838,2.973,-0.55],
      [-0.015,4.855,-0.55],
      [2.019,0.708,-0.55],
      [3.821,-3.013,-0.55],
      [1.975,-3.921,-0.55],
      [-1.894,3.93,-0.55],
      [-1.894,3.93,13.493],
      [-3.838,2.973,9.744],
      [-0.015,4.855,9.904],
      [0.028,-4.878,9.771],
      [3.821,-3.013,9.999],
      [2.019,0.708,9.936],
      [1.975,-3.921,13.524],
    ],
    faces: [
      [3,5,0],
      [3,1,6],
      [6,2,3],
      [5,3,4],
      [1,3,0],
      [1,8,6],
      [7,6,8],
      [6,7,9],
      [9,2,6],
      [8,1,0],
      [0,10,8],
      [3,12,4],
      [11,4,12],
      [2,9,3],
      [12,3,9],
      [10,0,5],
      [5,13,10],
      [11,5,4],
      [5,11,13],
      [12,9,7],
      [13,11,12],
      [12,7,13],
      [13,7,8],
      [8,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.82,-3.0],[-0.015,4.868]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.92,0.522],[5.0,7.12,0.522],[8.02,10.14,0.522]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.78,
    sill: true,
    ledge: 4.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-looiersdwarsstraat-68-amsterdam",
  name: "Tweede Looiersdwarsstraat 6–8 (Amsterdam)",
  description: "Tweede Looiersdwarsstraat 6–8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00211/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002589?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
