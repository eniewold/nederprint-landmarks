// Marnixstraat 36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172793",
  origin: [120555.87,488383.98],
  groundHeight: 44.286,
  groundSamplePoints: [[4.625,-1.823],[5.685,0.87],[3.564,-4.516],[5.602,-2.208]],
  groundNapM: 1.296,
  parts: [
  {
    vertices: [
      [1.246,-6.714,-0.55],
      [-5.489,-4.051,-0.55],
      [-1.244,6.726,-0.55],
      [5.49,4.058,-0.55],
      [2.273,5.334,-0.55],
      [-1.978,-5.438,-0.55],
      [2.273,5.334,13.606],
      [-1.244,6.726,9.778],
      [5.49,4.058,9.988],
      [-5.489,-4.051,9.803],
      [-1.978,-5.438,13.622],
      [1.246,-6.714,9.996],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [7,2,1],
      [1,9,7],
      [11,5,0],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.247,-6.714],[5.49,4.058]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.81,0.561],[4.89,6.92,0.561],[7.82,9.86,0.561]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.5,
    sill: true,
    ledge: 4.33,
  },
  {
    line: [[-1.243,6.725],[-5.488,-4.052]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.71,0.561],[4.79,6.77,0.561],[7.67,9.64,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-36-amsterdam",
  name: "Marnixstraat 36 (Amsterdam)",
  description: "Marnixstraat 36 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/15/TMX7316010203-002861/pano_0001_000060/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
