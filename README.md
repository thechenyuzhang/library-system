# Library circulation desk

This vanilla JavaScript exercise models a small library. A book has at most one borrower. The catalog and the borrower’s loan table should always tell the same story.

![Library after returning a loan](docs/previews/circulation.png)

## Check the two views after every action

| Action | Catalog | Borrower table |
|---|---|---|
| Loan an available copy | Mark the book as borrowed | Add one loan |
| Try to loan the same copy again | Keep the original borrower | Add nothing |
| Return it | Make the copy available | Remove only that loan |
| Let another loan expire | Keep that copy on loan | Mark it overdue |

The last row is the subtle case. Returning one book should leave the deadline of another book intact. The short timeout makes both behaviors observable in one session.

## Implementation

Open [the page](e2_library.html) and inspect [the handlers](e2_library.js). The example begins with three books, two patrons and an active loan. The accelerated deadline is three seconds. Reloading resets the in-memory state.

At the circulation desk, loan book 1 to card 1. Try to loan it again to card 0, then return it. Wait three seconds and inspect the original loan. Use [the stylesheet](e2_style.css) to trace the overdue indicator.

## Run locally

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Verification and limits

In Chromium, the valid loan created one extra row. The duplicate and unknown book added none. Returning the new loan left one original loan, which changed to overdue.

To extend the exercise, test a return just before expiry and verify that a stale timer cannot mark a later loan of the same book overdue.
