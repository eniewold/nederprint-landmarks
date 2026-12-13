// Vinkenstraat 80 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176502",
  origin: [120937.52,488397.72],
  groundHeight: 43.822,
  groundSamplePoints: [[-6.477,-5.534],[-7.165,-6.327],[-5.724,-6.187],[-6.412,-6.98]],
  groundNapM: 0.832,
  source: "BAG en AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-3.335,-6.475,14.065],
      [3.135,0.43,14.065],
      [0.225,3.15,14.065],
      [0.225,3.15,-0.55],
      [3.135,0.43,-0.55],
      [-3.335,-6.475,-0.55],
      [-6.345,-3.86,14.065],
      [-6.345,-3.86,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.345,-3.861],[-3.334,-6.473]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.85,0.72],[4.93,7.15,0.58],[8.05,10.27,0.58],[11.17,13.38,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.03,
    sill: true,
    ledge: 4.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "vinkenstraat-80-amsterdam",
  name: "Vinkenstraat 80 (Amsterdam)",
  description: "Vinkenstraat 80 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00224/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005294?volgnummer=2"],
});
