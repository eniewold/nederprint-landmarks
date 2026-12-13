// Marnixstraat 217 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174802",
  origin: [120362.52,487833.51],
  groundHeight: 44.402,
  groundSamplePoints: [[-4.014,1.645],[-2.751,4.839],[-5.277,-1.549],[-4.991,2.031]],
  groundNapM: 1.412,
  parts: [
  {
    vertices: [
      [0.244,-7.552,-0.55],
      [-5.282,-5.251,-0.55],
      [-0.23,7.526,-0.55],
      [5.298,5.258,-0.55],
      [-2.076,2.856,-0.55],
      [-3.301,-0.242,-0.55],
      [-2.738,1.182,-0.55],
      [-0.23,7.526,12.506],
      [-2.076,2.856,12.492],
      [5.298,5.258,16.937],
      [0.244,-7.552,16.906],
      [-5.282,-5.251,12.468],
      [-2.738,1.182,15.41],
      [-3.301,-0.242,12.483],
      [-0.431,0.397,14.292],
      [-0.431,0.397,14.959],
      [-1.37,-0.021,13.757],
      [-0.084,0.552,14.491],
    ],
    faces: [
      [4,2,3],
      [5,0,1],
      [3,6,4],
      [6,0,5],
      [0,6,3],
      [8,2,4],
      [2,8,7],
      [2,7,3],
      [9,3,7],
      [3,9,10],
      [10,0,3],
      [11,1,0],
      [0,10,11],
      [8,4,6],
      [6,12,8],
      [11,5,1],
      [5,11,13],
      [13,6,5],
      [6,13,12],
      [14,15,16],
      [15,14,17],
      [7,8,9],
      [10,9,17],
      [13,11,16],
      [17,9,8],
      [10,16,11],
      [10,17,14],
      [14,16,10],
      [16,15,12],
      [12,13,16],
      [8,12,15],
      [15,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.233,7.537],[-5.285,-5.24]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.75,3.69,0.708],[4.27,6.22,0.58],[7.12,9.06,0.58],[9.96,11.9,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.82,
    sill: true,
    ledge: 3.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-217-amsterdam",
  name: "Marnixstraat 217 (Amsterdam)",
  description: "Marnixstraat 217 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02191/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
