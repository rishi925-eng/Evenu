# 📊 Database ER Diagram

## Entity Relationship Diagram

```
┌───────────────┐
│     USER      │
├───────────────┤
│ user_id (PK)  │
│ name          │
│ email         │
│ phone         │
│ role          │ ← host / guest
│ id_verified   │
│ created_at    │
└───────┬───────┘
        │ 1
        │
        │ N
┌───────▼────────┐
│     HOME        │
├────────────────┤
│ home_id (PK)   │
│ user_id (FK)   │ ← owner
│ title          │
│ address        │
│ city           │
│ capacity       │
│ price_per_hr   │
│ allowed_events │
│ rules          │
│ rating         │
└───────┬────────┘
        │ 1
        │
        │ N
┌───────▼────────┐
│    BOOKING     │
├────────────────┤
│ booking_id(PK) │
│ home_id (FK)   │
│ guest_id (FK)  │
│ event_type     │
│ date           │
│ start_time     │
│ end_time       │
│ total_price    │
│ status         │
└───────┬────────┘
        │ 1
        ├────────┐
        │ 1      │ 1
┌───────▼──┐  ┌──▼────────┐
│ PAYMENT  │  │  REVIEW   │
├──────────┤  ├───────────┤
│payment_id│  │review_id  │
│booking_id│  │booking_id │
│amount    │  │rating     │
│status    │  │comment    │
└──────────┘  └───────────┘

┌────────────────┐
│   AI_RISK_LOG  │
├────────────────┤
│ risk_id (PK)   │
│ booking_id(FK) │
│ risk_score     │
│ risk_level     │
│ flagged        │
└────────────────┘
```

## Relationships

### User → Home (1:N)
- One user (host) can list multiple homes
- Each home belongs to one user

### Home → Booking (1:N)
- One home can have many bookings
- Each booking is for one home

### User → Booking (1:N)
- One user can make many bookings
- Each booking is made by one user

### Booking → Payment (1:1)
- Each booking has one payment
- Each payment belongs to one booking

### Booking → Review (1:1)
- Each completed booking can have one review
- Each review belongs to one booking

### Booking → AI Risk Log (1:1)
- Each booking has one risk assessment
- Each assessment belongs to one booking

## Key Constraints

- **Users**: Email must be unique
- **Bookings**: Cannot overlap for same home
- **Payments**: Must reference valid booking
- **Reviews**: Only allowed after event completion
- **Risk Logs**: Generated automatically on booking
