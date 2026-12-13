// Tweede Weteringplantsoen 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180095",
  origin: [121341.98,485810.18],
  groundHeight: 43.889,
  groundSamplePoints: [[-7.344,0.732],[-7.191,2.292],[-7.497,-0.828],[-8.389,0.835]],
  groundNapM: 0.899,
  parts: [
  {
    vertices: [
      [5.697,-3.722,-0.55],
      [-6.304,-2.517,-0.55],
      [-5.692,3.722,-0.55],
      [6.321,2.514,-0.55],
      [-6.304,-2.517,16.264],
      [5.697,-3.722,16.175],
      [6.321,2.514,16.18],
      [-5.692,3.722,16.269],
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
    line: [[-5.694,3.72],[-6.306,-2.519]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.54,0.651],[4.62,6.69,0.58],[7.59,9.65,0.58],[10.55,12.62,0.58],[13.52,15.58,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 16.22,
    sill: true,
    ledge: 4.06,
  },
  {
    line: [[5.697,-3.725],[6.321,2.512]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.52,0.651],[4.6,6.65,0.58],[7.55,9.6,0.58],[10.5,12.55,0.58],[13.45,15.5,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-weteringplantsoen-9-amsterdam",
  name: "Tweede Weteringplantsoen 9 (Amsterdam)",
  description: "Tweede Weteringplantsoen 9 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00785/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002602?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
