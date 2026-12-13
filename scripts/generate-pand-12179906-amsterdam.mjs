// Pand 12179906 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012179906",
  origin: [121273.56,486020.87],
  groundHeight: 44.181,
  groundSamplePoints: [[2.503,-0.484],[2.73,0.694],[2.275,-1.663],[3.534,-0.683]],
  groundNapM: 1.191,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121268,486015,121279,486027&WIDTH=22&HEIGHT=24&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-0.72,2.585,1.7],
      [-1.635,-2.13,1.7],
      [0.72,-2.585,1.7],
      [0.72,-2.585,-0.55],
      [-1.635,-2.13,-0.55],
      [-0.72,2.585,-0.55],
      [1.63,2.13,1.7],
      [1.63,2.13,-0.55],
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

const building = rokinBuilding(survey);
await building.save("pand-12179906-amsterdam", "Pand 12179906 (Amsterdam)", "Pand 12179906 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
