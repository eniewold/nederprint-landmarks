// Pand 12174844 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012174844",
  origin: [120691.35,486794.7],
  groundHeight: 44.17,
  groundSamplePoints: [[2.209,4.199],[2.283,5.247],[0.289,4.334],[0.362,5.382]],
  groundNapM: 1.18,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120684,486788,120699,486801&WIDTH=30&HEIGHT=26&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [4.035,2.72,1.86],
      [-3.645,3.255,1.86],
      [-4.025,-2.735,1.86],
      [-4.025,-2.735,-0.55],
      [-3.645,3.255,-0.55],
      [4.035,2.72,-0.55],
      [3.655,-3.245,1.86],
      [3.655,-3.245,-0.55],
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
await building.save("pand-12174844-amsterdam", "Pand 12174844 (Amsterdam)", "Pand 12174844 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"]);
