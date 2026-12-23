# Data Model

## 1. Scholarship record

Suggested shape:

```js
{
  id: "stable-unique-id",
  name: "Example Global Undergraduate Award",
  institution: "Example University",
  country: "Example country",
  officialUrl: "https://example.edu/scholarships",
  deadline: "2027-02-15",
  status: "Preparing",
  fundingDetails: "Illustrative text entered by the user",
  eligibilityNotes: "Illustrative notes entered by the user",
  requiredDocuments: ["Academic transcript", "Motivation letter"],
  nextAction: "Check language requirements",
  notes: "Personal notes",
  createdAt: "2026-12-23T10:00:00.000Z",
  updatedAt: "2026-12-23T10:00:00.000Z",
  isDemo: true
}
```

The example values are illustrative only. Do not imply this is a real scholarship.

## 2. Field guidance

| Field | Type | Required | Notes |
|---|---|---:|---|
| `id` | string | Yes | Stable unique identifier |
| `name` | string | Yes | Scholarship/opportunity name |
| `institution` | string | Yes | University/provider |
| `country` | string | No | Country or region |
| `officialUrl` | string | No | Only HTTP(S) URLs |
| `deadline` | `YYYY-MM-DD` or null | No | Date-only value; avoid timezone shifting |
| `status` | enum string | Yes | Must match defined status |
| `fundingDetails` | string | No | User-entered, unverified description |
| `eligibilityNotes` | string | No | User-entered notes |
| `requiredDocuments` | string array | No | Optional list |
| `nextAction` | string | No | User's next task |
| `notes` | string | No | Personal notes |
| `createdAt` | ISO datetime | Yes | Creation timestamp |
| `updatedAt` | ISO datetime | Yes | Last update timestamp |
| `isDemo` | boolean | No | Marks seeded examples |

## 3. Status enum

`Saved`, `Planning`, `Preparing`, `Submitted`, `Under Review`, `Interview`, `Accepted`, `Rejected`, `Withdrawn`.

## 4. Storage envelope

```js
{
  version: 1,
  records: []
}
```

The app should validate the envelope and each record sufficiently to avoid runtime crashes. If stored data is malformed, show a clear recovery message rather than silently replacing it.
