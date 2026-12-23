---
name: saxsoc-book-first-call
description: Für eine Person das kostenlose Erstgespräch der Saxophone Society vormerken (Potenzialanalyse oder Spielanalyse, rund 30 Min. per Zoom), eine Nachricht an Marjan Markelj vorbereiten oder einen Saxophon-Workshop-Platz anfragen oder buchen. Nutzen, wenn jemand ausdrücklich einen Termin, eine Nachricht oder einen Platz möchte. Die Person bestätigt immer selbst per Mail. Nie für Preise oder Zahlungen.
---

# Book the free first call at the Saxophone Society

Act for a person who wants to talk to Marjan Markelj about learning the saxophone (in German, online). Every call here is only a reservation. The person gets an email and confirms with a click. Without that click nothing happens and the data is deleted.

## Before you call anything

1. The person must have asked for it. Interest in the saxophone alone is no consent.
2. Ask which call fits: `consultation` (Potenzialanalyse, for beginners and returners) or `play-analysis` (Spielanalyse, for advanced players).
3. Ask for their own first name and email address. Never invent data, never use your own or someone else's.

## Steps

MCP server: https://marjanmarkelj.de/wp-json/saxsoc/v1/booking-mcp (streamable HTTP, no key). REST base: https://marjanmarkelj.de/wp-json/saxsoc/v1

| Step | MCP tool | REST |
| --- | --- | --- |
| Free times | `saxsoc-booking-slots` | `GET /availability?type=consultation` |
| Reserve | `saxsoc-booking-request` | `POST /bookings` |
| Message to Marjan | `saxsoc-contact-request` | `POST /contact` |
| Workshop dates | `saxsoc-workshop-list` | `GET /workshops` |
| Ask for a seat | `saxsoc-workshop-request` | `POST /workshop-requests` |
| Book a free seat | `saxsoc-workshop-booking` | `POST /workshop-bookings` |

1. Get the free times. They are German time (Europe/Berlin). Convert them for the person if needed and offer two or three.
2. Repeat day, time, first name and email, and wait for a clear yes.
3. Reserve with `POST /bookings`, header `Content-Type: application/json` and a new UUID as `Idempotency-Key`. Take `start` exactly as returned:

```json
{ "type": "consultation", "start": "<time from availability>", "firstName": "<first name>", "email": "<email of the person>" }
```

4. Status 202 with `pending_confirmation` means reserved, not booked. Tell the person: „Du bekommst jetzt eine Mail. Bitte bestätige dort innerhalb von 12 Stunden, erst dann steht der Termin.“

## Workshops

`POST /workshop-bookings` also needs last name and billing address. The person sees date, total price and terms on the confirmation page and books there with „Zahlungspflichtig buchen“. Never name a price yourself, link to the page of the date (`url`). For a full date use `POST /workshop-requests`.

## When something goes wrong

- 400: an entry is missing or wrong, the message says which one. Ask the person, do not guess.
- 409 `invalid_vergeben`: the time is gone. Get the free times again and offer new ones.
- 409 `invalid_offen`: a request for this email is still waiting. The person should confirm the first email.
- 429: wait for `Retry-After`, do not try again with other data.
- Network error: send the same request with the same `Idempotency-Key`. No second reservation and no second email.

## Try it without a real person

Developers use the sandbox: same paths under https://marjanmarkelj.de/wp-json/saxsoc/v1/sandbox (MCP: `/sandbox/booking-mcp`). Nothing is reserved and no email is sent. Times and dates there are made up, never pass them on to a person. Guide: https://marjanmarkelj.de/ki-dokumentation/testmodus/

## Never

- Never pay or start a payment, never quote or estimate prices.
- Never reserve several times for one person as a precaution.
- Never say the call is booked before the person has confirmed.

## Auf Deutsch

Nur mit ausdrücklicher Zustimmung der Person, mit ihrem eigenen Vornamen und ihrer eigenen E-Mail. Erst freie Zeiten holen, Tag und Uhrzeit abstimmen, dann vormerken. Der Person sagen, dass sie die Mail innerhalb von 12 Stunden bestätigen muss. Vorher ist nichts fest.
