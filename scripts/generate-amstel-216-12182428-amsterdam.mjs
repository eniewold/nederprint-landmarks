// Amstel 216 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182428",
  origin: [121818.0,486465.6],
  groundHeight: 43.803,
  groundSamplePoints: [[-3.879,-1.162],[-2.655,-5.228],[-5.103,2.904],[-4.884,-1.465]],
  groundNapM: 0.813,
  parts: [
  {
    vertices: [
      [-5.032,7.348,-0.55],
      [0.039,8.94,-0.55],
      [5.091,-7.254,-0.55],
      [-0.136,-8.916,-0.55],
      [1.652,3.772,-0.55],
      [-3.506,2.276,-0.55],
      [0.039,8.94,2.747],
      [-5.032,7.348,2.774],
      [-3.506,2.276,2.817],
      [1.652,3.772,3.136],
      [1.652,3.772,2.791],
      [-3.506,2.276,3.158],
      [-0.136,-8.916,2.778],
      [5.091,-7.254,2.76],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [8,11,9],
      [9,10,8],
      [1,6,4],
      [10,4,6],
      [12,5,3],
      [8,12,11],
      [5,12,8],
      [13,3,2],
      [3,13,12],
      [10,9,13],
      [2,4,13],
      [10,13,4],
      [7,8,6],
      [10,6,8],
      [11,12,9],
      [13,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.034,7.359],[-0.138,-8.905]],
    margin: 0.44,
    bays: 8,
    entrance: 0,
    storeys: [[0.53,2.11,0.533]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[5.089,-7.243],[0.038,8.952]],
    margin: 0.44,
    bays: 8,
    entrance: -1,
    storeys: [[0.53,2.09,0.532]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.138,-8.905],[5.089,-7.243]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.1,0.592]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.038,8.952],[-5.034,7.359]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.08,0.576]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-216-12182428-amsterdam",
  name: "Amstel 216 (Amsterdam)",
  description: "Amstel 216 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 8 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002701?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
