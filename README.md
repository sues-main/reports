<p align="center"><img src="assets/sues-gear.png" alt="SUES logo" width="140"></p>

<h1 align="center">SUES Reports</h1>

<p align="center"><b>Official reports of the Soroti University Engineering Society (SUES)</b><br>
<i>Advancing Innovation</i></p>

**Read online:** https://sues-main.github.io/reports/

## Reports

| Year | Report | Read | Download |
|---|---|---|---|
| 2026/27 | End-of-Semester Report, Semester One | [Web page](https://sues-main.github.io/reports/2026-27/semester-1/) · [On GitHub](2026-27/semester-1/README.md) | [PDF](https://github.com/sues-main/reports/releases/tag/2026-27-semester-1) |

## How this repository is organised

```
reports/
├── index.html                 the list of reports (home page of the website)
├── assets/                    shared logo and page style
└── 2026-27/
    └── semester-1/
        ├── index.html         the report as a web page
        ├── README.md          the same report, readable on GitHub
        └── images/            pictures used in the report
```

Each report also has a **GitHub Release** carrying a PDF version of the report.

## Adding a new report

1. Create a folder for it, for example `2026-27/semester-2/`.
2. Copy `index.html`, `README.md` and `images/` from the previous report and replace the text and pictures.
3. Add a row to the table above and a card to the home page (`index.html`).
4. Create a release (**Releases → Draft a new release**) with a tag such as `2026-27-semester-2`, and attach the PDF version.

The website updates by itself a minute or two after changes are saved to the `main` branch.

## Feedback form

Each report page ends with a feedback form (a Google Form owned by the **sues@sun.ac.ug** Google account).

- Responses go to a private Google Sheet, **"SUES Report Feedback (Responses)"**, in that account's Drive, and each new response is emailed to sues@sun.ac.ug.
- Respondents' email addresses and phone numbers are never published on this site.
- To add a new report to the form's "Which report?" list, edit the form while signed in as sues@sun.ac.ug.
- `tools/create-feedback-form.gs` is the script that created the form, kept in case it ever needs to be rebuilt.

## Handover to the next Cabinet

The `sues-main` organisation belongs to the Society, not to any one person. Officers use their own GitHub accounts; no password is ever passed on.

At the end of each term the outgoing Cabinet should:

1. Ask the incoming President and General Secretary for their GitHub usernames.
2. Invite them as **Owners**: *Organisation → People → Invite member → Role: Owner*.
3. Confirm that both new owners have accepted and can open *Settings*.
4. Remove the outgoing officers' owner access (or change it to *Member*).
5. Make sure there are **always at least two owners**, so access never depends on one person.
6. Update the organisation's contact email in *Settings* if it changes.
7. Pass on access to the **sues@sun.ac.ug** Google account, which owns the feedback form and its responses.
