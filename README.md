# UK Road Accidents Analysis (2024–2025) — MongoDB Aggregation

**Author:** Anant Mittal  
**Roll No:** 075006  

## Overview
This repository contains MongoDB aggregation pipelines, data summaries, and analytical insights derived from **45,000 UK road accident records** (2024–2025) sourced from the **UK Department for Transport (STATS19)**.

## Dataset Details
- **File:** `data/UK_Accidents_2024_2025_45k_GPS.csv` (upload separately if exceeding GitHub's file size limits)
- **Source:** UK Department for Transport (STATS19)
- **Records:** 45,000 accidents
- **Columns (10):** `ID`, `Source`, `Severity`, `Start_Time`, `End_Time`, `Start_Lat`, `Start_Lng`, `End_Lat`, `End_Lng`, `Distance(mi)`
- **Timeframe:** January 1, 2024 – December 14, 2025

## Repository Structure
```
.
├── README.md
├── .gitignore
├── queries/
│   ├── ps1_severity_impact.js          # MongoDB pipeline for Problem Statement 1
│   └── ps2_time_severity.js            # MongoDB pipeline for Problem Statement 2
└── results/
    ├── ps1_severity_summary.csv        # Aggregated output for Problem Statement 1
    └── ps2_top_timestamps_by_severity.csv  # Top timestamps per severity for PS2
```

## Problem Statements

### 1. Total Accidents & Average Road Impact by Severity
Groups accidents by `$Severity` to calculate total count (`total_accidents`), cumulative road distance affected (`Total_mile`), and average road distance affected per accident (`avg_mile`).

| Severity | Total Accidents | Share (%) | Total Distance (mi) | Avg Distance (mi) |
| :--- | ---: | ---: | ---: | ---: |
| 1 | 35,035 | 77.86% | 6,137.19 | 0.175 |
| 3 | 9,465 | 21.03% | 4,480.03 | 0.473 |
| 4 | 500 | 1.11% | 489.92 | 0.980 |

*Note: Severity 2 is not present in this dataset.*

### 2. Accident Frequency by Time of Day & Severity
Extracts the time-of-day portion from `$Start_Time` using `$substr`, groups by `(time, Severity)`, counts occurrences, and sorts by `Severity` ascending and `total` descending.

**Top Peak Timestamps:**
- **Severity 1:** `18:00:00` (325), `17:00:00` (317), `16:00:00` (307), `16:30:00` (298), `15:30:00` (283)
- **Severity 3:** `17:00:00` (83), `15:00:00` (78), `18:30:00` (76), `18:00:00` (73), `17:30:00` (67)
- **Severity 4:** `14:25:00` (6), `16:00:00` (6), `07:00:00` (4), `21:10:00` (4), `08:55:00` (3)

**Overall Peak Hours:** 5 PM (3,801), 4 PM (3,735), 3 PM (3,600), 6 PM (3,405), and 8 AM (2,869).

## Key Insights
1. **Inverse Frequency-to-Impact Relationship:** Severity 1 accounts for 77.86% of accidents with a low average impact (0.175 mi), whereas Severity 4 (1.11% of volume) disrupts an average of 0.980 miles—over **5.6× more** per incident.
2. **Disproportionate Operational Disruption:** Severity 3 and 4 combined represent 22.14% of accidents yet account for nearly **45%** (4,969.95 of 11,107.14 miles) of total road mileage affected.
3. **Evening Rush-Hour Concentration:** Both Severity 1 and 3 peak heavily between 3:00 PM and 6:30 PM.
4. **Timestamp Rounding & Off-Peak Severity 4:** Top timestamps frequently land on `:00` and `:30` marks due to reporting rounding; Severity 4 shows notable occurrences in early morning (`07:00`, `08:55`) and late evening (`21:10`) windows.

## How to Run
1. Import `UK_Accidents_2024_2025_45k_GPS.csv` into your MongoDB collection (e.g., `uk_accidents`):
   ```bash
   mongoimport --db accidents_db --collection uk_accidents --type csv --headerline --file data/UK_Accidents_2024_2025_45k_GPS.csv
   ```
2. Run either aggregation script in `mongosh` or paste the pipeline into MongoDB Compass:
   ```bash
   mongosh accidents_db queries/ps1_severity_impact.js
   mongosh accidents_db queries/ps2_time_severity.js
   ```
