// Anjeliersstraat 189–191 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174806",
  origin: [120415.07,487781.42],
  groundHeight: 44.001,
  groundSamplePoints: [[2.022,-5.953],[-0.529,-6.838],[4.573,-5.068],[2.367,-6.945]],
  groundNapM: 1.011,
  parts: [
  {
    vertices: [
      [-6.684,2.956,-0.55],
      [3.553,6.398,-0.55],
      [6.686,-2.919,-0.55],
      [-3.519,-6.458,-0.55],
      [-3.984,-5.074,-0.55],
      [6.187,-1.434,-0.55],
      [-6.684,2.956,11.993],
      [-3.984,-5.074,2.784],
      [-3.984,-5.074,11.825],
      [6.187,-1.434,2.814],
      [6.187,-1.434,11.953],
      [-3.519,-6.458,2.822],
      [3.553,6.398,12.117],
      [6.686,-2.919,2.855],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [7,4,3],
      [3,11,7],
      [0,6,1],
      [12,1,6],
      [11,3,2],
      [2,13,11],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.55,6.409],[-6.688,2.967]],
    margin: 0.44,
    bays: 5,
    entrance: 0,
    storeys: [[0.75,3.03,0.526],[3.89,5.67,0.526],[6.72,8.5,0.526],[9.72,11.5,0.526]],
    depth: 0.41,
    arch: 0,
    crown: 11.97,
    sill: false,
    ledge: 3.33,
  },
  {
    line: [[-3.522,-6.448],[6.682,-2.908]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.14,0.526]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "anjeliersstraat-189191-amsterdam",
  name: "Anjeliersstraat 189–191 (Amsterdam)",
  description: "Anjeliersstraat 189–191 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01093/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002718?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
