# Library circulation · Whose deadline just expired?

I used a three-second loan period to make an awkward state problem visible in a single browser session. If one reader returns a book and someone else immediately borrows it, an old timer can wake up during the new loan.

![Library after returning a loan](docs/previews/circulation.png)

## Two borrowers, one copy

| Proposed sequence for book 1 | Expected display |
|---|---|
| 0 s · Card 1 borrows the book | One loan for card 1 |
| 1 s · Return it | Available again |
| 2 s · Card 0 borrows it | One new loan due at 5 s |
| 3 s · First timer fires | The new loan is still current |
| 5 s · Second timer fires | The new loan becomes overdue |

[Checkout](e2_library.js#L124-L149) writes a new `dueAt` timestamp. [The overdue handler](e2_library.js#L401-L421) checks the current borrower and deadline when a callback fires. This lets an obsolete timer return without changing the new row.

The sequence above is a proposed regression test. In the separate Chromium walkthrough, a valid loan added one row, duplicate and unknown books added none, and returning the new loan left the original loan to expire.

<details>
<summary>Repeat the circulation desk walkthrough</summary>

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [e2_library.html](e2_library.html) at `http://127.0.0.1:8000/e2_library.html`. Start with three books, two patrons and one loan. Lend book 1 to card 1, try lending it again to card 0 and return it. Compare the catalog with the borrowers' tables. [The stylesheet](e2_style.css) determines the overdue color. Reloading resets the in-memory state.

</details>
