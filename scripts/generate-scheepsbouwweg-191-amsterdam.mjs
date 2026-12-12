// Scheepsbouwweg 191 in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249201",
  origin: [121844.01,491224.86],
  groundHeight: 44.13,
  groundSamplePoints: [[3.772,-1.053],[3.554,-1.837],[3.989,-0.27],[4.784,-1.334]],
  groundNapM: 1.14,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121838,491219,121850,491231&WIDTH=24&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "De derde bouwlaag ligt terug van de witte straatgevel. Het hogere platte dak is gemeten in AHN6 en bevestigd op het gevelbeeld van deze woningen.",
  heightCheck: {"delta":[0.04,0.05,0.08],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":32,"roofZones":[]},
  courts: 0,
  parts: [
  {
    vertices: [
      [2.2902,1.0494,9.72],
      [-2.9048,-0.8636,9.72],
      [1.4201,-2.085,9.72],
      [1.4201,-2.085,-0.55],
      [-2.9048,-0.8636,-0.55],
      [2.2902,1.0494,-0.55],
      [2.9061,0.8755,7.17],
      [2.2902,1.0494,7.17],
      [1.4201,-2.085,7.17],
      [2.9061,0.8755,-0.55],
      [-2.0214,2.2662,9.72],
      [-2.0214,2.2662,-0.55],
      [2.036,-2.259,7.17],
      [2.036,-2.259,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [3,5,9],
      [10,1,0],
      [5,4,11],
      [12,6,8],
      [3,9,13],
      [8,7,2],
      [2,7,0],
      [4,3,1],
      [1,3,8],
      [1,8,2],
      [9,5,6],
      [6,5,7],
      [5,11,7],
      [7,11,0],
      [0,11,10],
      [11,4,10],
      [10,4,1],
      [3,13,8],
      [8,13,12],
      [13,9,12],
      [12,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.036,-2.259],[2.906,0.875]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.29,0.72],[4.48,6.49,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.13,
    sill: false,
    ledge: 3.81,
    top: {"center":1.63,"width":2.17,"peak":9.72,"eave":6.98,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-191-amsterdam",
  name: "Scheepsbouwweg 191",
  description: "De gevel aan de waterzijde is circa 3,25 m breed met tuitgevel. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00374/equirectangular/panorama_4000.jpg"],
});
