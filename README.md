# Library circulation desk

This vanilla JavaScript exercise models a small library. A book has at most one borrower. The catalog and the borrower’s loan table should always tell the same story.

![Library after returning a loan](docs/previews/circulation.png)

## How it works

Open [the page](e2_library.html) and inspect [the handlers](e2_library.js). The example begins with three books, two patrons and an active loan. The accelerated deadline is three seconds. Reloading resets the in-memory state.

At the circulation desk, loan book 1 to card 1. Try to loan it again to card 0, then return it. Wait three seconds and inspect the original loan. Use [the stylesheet](e2_style.css) to trace the overdue indicator.

## Local setup

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Results and limits

In Chromium, the valid loan created one extra row. The duplicate and unknown book added none. Returning the new loan left one original loan, which changed to overdue.
