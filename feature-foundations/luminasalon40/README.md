# Add customer loyalty ledger

## Purpose

Tracks loyalty points earned and redeemed through salon visits.

## Module

```javascript id="ls40doc"
import {
    createRecord,
    searchRecords,
    summarizeRecords
} from "./customer-loyalty-ledger.js";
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
