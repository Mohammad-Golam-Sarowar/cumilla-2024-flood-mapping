# Satellite-Based Flood-Change Mapping and Spatial Analysis of Cumilla District, Bangladesh

**September 2024 | An Independent Earth Observation and Geospatial Analysis Project**

Exploring flood-related surface changes through Sentinel-1 Synthetic Aperture Radar (SAR), Google Earth Engine, and administrative-level spatial analysis.

---

## 1. Project Overview

Flooding is a recurring environmental challenge in Bangladesh. Understanding its spatial distribution through satellite observations and geospatial analysis can contribute to better environmental assessment and disaster-related information.

This independently undertaken project explores flood-related surface changes in Cumilla District, Bangladesh, during the September 2024 flood period.

Using **Copernicus Sentinel-1 Synthetic Aperture Radar (SAR)** imagery and **Google Earth Engine (GEE)**, the project develops pre-flood and flood-period backscatter composites, performs threshold-based change detection, applies a frequently observed permanent-water mask, and examines the spatial distribution of preliminary change areas across 17 Upazilas and Cumilla City Corporation.

The work brings together Earth Observation, radar remote sensing, geospatial data processing, spatial analysis, and map-based visualization in a reproducible technical workflow.

## 2. Project Objectives

- Explore the application of Sentinel-1 SAR imagery for flood-related surface change analysis.
- Process satellite observations using Google Earth Engine.
- Generate pre-flood and flood-period backscatter composites.
- Examine changes in VV backscatter between the selected observation periods.
- Apply a permanent-water reference mask to refine the exploratory change layer.
- Estimate preliminary change areas at district and administrative levels.
- Investigate threshold sensitivity and spatial variation across administrative units.
- Document the complete workflow, outputs, and limitations in a public repository.

## 3. Study Area

**Cumilla District, Bangladesh**

The project uses a Bangladesh Admin3 administrative boundary dataset to define the study area and conduct administrative-level spatial analysis.

| Study Area Information | Details |
|---|---|
| Country | Bangladesh |
| District | Cumilla |
| District boundary area | Approximately 3,095.41 km² |
| Administrative units | 17 Upazilas |
| Additional administrative unit | 1 City Corporation |
| Event context | September 2024 flood period |

## 4. Earth Observation Data and Tools

| Data / Technology | Application |
|---|---|
| Copernicus Sentinel-1 SAR GRD | VV backscatter observations |
| Google Earth Engine | Cloud-based satellite data processing |
| JRC Global Surface Water v1.4 | Frequently observed water masking |
| Bangladesh Admin3 boundaries | Administrative spatial analysis |
| JavaScript | Earth Engine workflow development |

### Satellite Observation Periods

- **Pre-flood reference period:** 20 March – 10 May 2024
- **Flood-period observation window:** 20 August – 15 September 2024

The analysis used 14 pre-flood and 11 flood-period Sentinel-1 images.

## 5. Methodological Workflow

The analysis follows a sequence of geospatial processing operations:

1. **Administrative boundary selection:** Identify Cumilla District and its administrative units from the Bangladesh Admin3 dataset.
2. **Satellite data filtering:** Retrieve Sentinel-1 GRD observations for the selected periods and study geometry.
3. **SAR compositing:** Generate median VV backscatter composites for the pre-flood and flood-period windows.
4. **Backscatter difference analysis:** Calculate the difference between the two temporal composites.
5. **Permanent-water masking:** Use JRC Global Surface Water occurrence data to mask pixels with water occurrence of 90% or higher.
6. **Threshold-based change detection:** Apply an exploratory VV difference threshold of 1.5 dB.
7. **Area estimation:** Calculate preliminary change areas using pixel-area reduction.
8. **Administrative spatial analysis:** Summarize preliminary change areas across 17 Upazilas and Cumilla City Corporation.
9. **Threshold sensitivity assessment:** Compare results at 1.0, 1.5, and 2.0 dB.

## 6. Preliminary Results

### District-Level Summary

| Indicator | Result |
|---|---:|
| District boundary area | 3,095.41 km² |
| Pre-flood Sentinel-1 images | 14 |
| Flood-period Sentinel-1 images | 11 |
| Preliminary change area (1.5 dB) | 202.73 km² |
| Upazilas analysed | 17 |
| City Corporation analysed | 1 |
| City Corporation preliminary change area | 1.53 km² |

### Threshold Sensitivity Analysis

| VV Difference Threshold | Preliminary Change Area |
|---|---:|
| 1.0 dB | 223.42 km² |
| 1.5 dB | 202.73 km² |
| 2.0 dB | 185.70 km² |

The estimated area decreases as the threshold becomes more restrictive. This demonstrates the influence of threshold selection on SAR-based change detection.

### Administrative-Level Analysis

The project estimates preliminary change areas for 17 Upazilas and separately analyses Cumilla City Corporation.

The administrative results are available in the `results/` directory as a CSV dataset, allowing the values to be inspected and reused for further geospatial analysis.

## 7. Maps and Geospatial Outputs

The `maps/` directory contains exported visual outputs from the Google Earth Engine workflow, as shown below:

### 1. Pre-flood Sentinel-1 VV Composite

![Pre-flood Sentinel-1 VV Composite](maps/cumilla_pre_flood_sentinel1.png)

### 2. Flood-period Sentinel-1 VV Composite

![Flood-period Sentinel-1 VV Composite](maps/cumilla_flood_period_sentinel1.png)

### 3. District-level Preliminary Flood-Change Map

![District-level Preliminary Flood-Change Map](maps/cumilla_district_preliminary_flood_change_map.png)

### 4. Upazila-level Spatial Distribution Map

![Upazila-level Spatial Distribution Map](maps/Cumilla_upazila_flood_change_map.png)

These outputs provide a visual comparison of satellite observations and the administrative distribution of detected changes.

## 8. Technical Report

A technical report documents the project background, study area, data sources, processing methodology, preliminary findings, administrative analysis, limitations, and references.

[![Technical Report Cover](report/Cumilla_2024_Flood_Mapping_Report_Cover.png)](report/Cumilla_2024_Flood_Mapping_Technical_Report.pdf)

*Click the cover image to view the complete technical report (PDF).*

## 9. Repository Structure

```text
cumilla-2024-flood-mapping/
│
├── gee/
│   └── flood_mapping.js
│
├── maps/
│   ├── cumilla_pre_flood_sentinel1.png
│   ├── cumilla_flood_period_sentinel1.png
│   ├── cumilla_district_preliminary_flood_change_map.png
│   └── cumilla_upazila_flood_change_map.png
│
├── results/
│   ├── upazila_flood_change_area.csv
│   └── district_flood_change_summary.csv
│
├── report/
│   └── Cumilla_2024_Flood_Mapping_Technical_Report.pdf
│
├── references/
│
├── LICENSE
└── README.md
```

## 10. Limitations and Interpretation

The mapped areas represent **preliminary SAR backscatter-change estimates**, not independently validated flood-inundation measurements.

Important limitations include:

- The workflow uses a threshold-based comparison of two temporal composites.
- Backscatter changes may result from factors other than flooding.
- The permanent-water mask does not perfectly distinguish all permanent, seasonal, and event-related water.
- No independent ground-truth dataset or field verification was used.
- No formal accuracy assessment or validated flood-extent measurement has been completed.
- Administrative area estimates depend on the selected boundary dataset and its geometry.

Therefore, the results should be interpreted as exploratory geospatial outputs rather than an official flood extent or verified flood-impact assessment.

## 11. Data Sources and References

1. **Copernicus Sentinel-1 SAR GRD** – Google Earth Engine Data Catalog  
   https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S1_GRD

2. **JRC Global Surface Water v1.4** – Google Earth Engine Data Catalog  
   https://developers.google.com/earth-engine/datasets/catalog/JRC_GSW1_4_GlobalSurfaceWater

3. **Bangladesh Subnational Administrative Boundaries** – Humanitarian Data Exchange  
   https://data.humdata.org/

4. **Google Earth Engine Documentation**  
   https://developers.google.com/earth-engine

## 12. Author and Project Context

**Mohammad Golam Sarowar**

This project reflects an independent effort to explore the application of satellite remote sensing and geospatial technologies to a real-world environmental event in Bangladesh.

It documents practical engagement with Earth Observation data, radar backscatter processing, cloud-based geospatial computing, administrative spatial analysis, and technical project documentation.

**Repository:**  
https://github.com/Mohammad-Golam-Sarowar/cumilla-2024-flood-mapping

---

*An independent geospatial technical portfolio project focused on Earth Observation, SAR-based change analysis, and spatial investigation of the September 2024 flood context in Cumilla District, Bangladesh.*
