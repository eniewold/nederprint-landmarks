// Laurierstraat 97 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174710",
  origin: [120422.58,487214.65],
  groundHeight: 43.803,
  groundSamplePoints: [[-2.887,7.087],[-1.631,7.577],[-4.144,6.597],[-3.269,8.065]],
  groundNapM: 0.813,
  parts: [
  {
    vertices: [
      [-3.862,5.244,-0.55],
      [0.211,6.568,-0.55],
      [4.911,-4.806,-0.55],
      [-0.109,-6.855,-0.55],
      [-4.909,4.836,-0.55],
      [-0.109,-6.855,11.202],
      [4.911,-4.806,11.219],
      [-3.862,5.244,11.206],
      [-4.909,4.836,11.203],
      [0.211,6.568,11.22],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [3,0,2],
      [5,3,2],
      [2,6,5],
      [4,8,0],
      [7,0,8],
      [5,4,3],
      [4,5,8],
      [1,9,6],
      [6,2,1],
      [0,7,1],
      [9,1,7],
      [5,6,7],
      [7,8,5],
      [9,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.116,6.809],[-4.91,4.849]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.61,0.584],[3.8,5.37,0.584],[6.38,7.95,0.584],[8.96,10.53,0.584]],
    depth: 0.41,
    arch: 0,
    crown: 11.17,
    sill: false,
    ledge: 3.13,
  },
  {
    line: [[-0.109,-6.842],[4.91,-4.792]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.61,0.586],[3.8,5.37,0.586],[6.38,7.95,0.586],[8.96,10.53,0.586]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laurierstraat-97-amsterdam",
  name: "Laurierstraat 97 (Amsterdam)",
  description: "Laurierstraat 97 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004137?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
