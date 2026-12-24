# Add stylist availability calendar

## Purpose

Tracks stylist working hours, leave and available appointment slots.

## Module

```javascript id="ls40doc"
import {
    createRecord,
    searchRecords,
    summarizeRecords
} from "./stylist-availability-calendar.js";
```

## Included operations

- Validate input records.
- Create normalized records with timestamps.
- Search records using selected fields.
- Generate record summaries.
- Export records as JSON.

## Integration status

This is a standalone extension foundation. It does not include
application UI wiring, authentication, database persistence or
integration with existing LuminaSalon workflows.
