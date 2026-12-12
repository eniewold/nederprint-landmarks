// Henri Berssenbruggehof 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012088529",
  origin: [128184.28,485690.71],
  groundHeight: 43.354,
  groundSamplePoints: [[-0.473,-5.032],[4.926,1.126]],
  groundNapM: 0.364,
  parts: [
  {
    vertices: [
      [-6.266,1.843,-0.55],
      [-2.649,5.968,-0.55],
      [6.264,-1.847,-0.55],
      [2.646,-5.977,-0.55],
      [-2.649,5.968,9.443],
      [-6.266,1.843,9.494],
      [6.264,-1.847,9.611],
      [2.646,-5.977,9.662],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.645,-5.972],[6.264,-1.843]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.05,0.65],[7.06,8.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.58,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "henri-berssenbruggehof-17-amsterdam",
  name: "Henri Berssenbruggehof 17",
  description: "De gevel aan de waterzijde is circa 5,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000536/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
