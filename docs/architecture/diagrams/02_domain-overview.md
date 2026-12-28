# flowdock™ Domain Overview

This diagram shows the main business concepts within flowdock™.

```mermaid
flowchart TB

Customer[Customer]

Reservation[Reservation]

ReservationLine[Reservation Line]

Product[Product]

Allocation[Allocation]

ParticipantAssignment[Participant Assignment]

Asset[Asset]

AssetType[Asset Type]

Hub[Hub]

RentalLocation[Rental Location]

Driver[Driver]

Participant[Participant]

Incident[Incident]

Transaction[Transaction]


Customer -->|creates| Reservation

Reservation -->|is for| RentalLocation

Reservation -->|contains| ReservationLine

Reservation -->|may have| Participant

ReservationLine -->|references| Product

ReservationLine -->|may receive| Allocation

Allocation -->|assigns| Asset

Asset -->|is of| AssetType

Product -->|requires| AssetType

ReservationLine -->|may receive| ParticipantAssignment

ParticipantAssignment -->|assigns| Participant

Hub -->|owns| Asset

Hub -->|supplies assets to| RentalLocation

Hub -->|recruits| Driver

RentalLocation -->|assigned during shifts| Driver

Driver -->|handles| Incident

Reservation -->|can have| Incident

Reservation -->|may result in| Transaction

Incident -->|may result in| Transaction
```
