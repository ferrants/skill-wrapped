# Question bank

Use this to fill gaps, not as a form to read aloud. Most answers can be found in the request, the project or the data itself. Ask only for the rest, and group questions so the user answers once.

## About the subject and reader

- What is the Wrapped about? (a brand, a store, a person, a team, a product, a community, a repo)
- Who receives it, and who might they forward it to? (the subject themselves, their boss, their followers, the public)
- What does the sender want from it? (delight, retention, a referral, social proof, a reason to reply)
- Is there a relationship to be careful with? For example, an agency's client, or a reseller's end customer.
- How many subjects? With one, you can hand-craft it. With many, you need a data file plus a template, and copy rules that hold up for weak years too.

## About the period

- Which window: calendar year, year to date, fiscal year, membership year, or "since you joined"?
- Is the period finished? If it isn't (for example, a December send), say "Jan 1 – Nov 30" rather than "2026".
- Does every data source cover the whole window? Note the ones that start late or have gaps.
- Is there a previous period to compare against? Year-over-year claims need the same window last year.

## About the data

- Where does it live? (SQL database, warehouse, analytics tool, CSV export, API, spreadsheet, a paste)
- Who can access it, and is it OK to query production?
- What's the grain? Daily data gives you peaks and a sparkline. Monthly data gives you seasons. Event-level data gives you hours, streaks and firsts.
- Which numbers does the user believe are the most impressive? Check them, because they're often right but sometimes measured differently.
- Is there a peer group for benchmarks? Is its size confidential? (If it is, rank with "Top X%" only.)
- Are there test or internal records, refunds, cancellations, or bots to exclude?
- Are there mixed currencies, time zones or units that need normalizing?
- Is anything recorded at a parent level (an organization, an agency, a household) that can't be split per subject?

## About privacy and sharing

- Which numbers would the subject be uncomfortable seeing posted publicly? (Typical answers: revenue, spend, margins, customer counts, anything about other people.)
- Should there be a share-safe version, and is it the default?
- Can real product, customer or employee names appear?
- Should the platform's own size stay private? (Count of users, total volume, number of peers.)
- Where will it be hosted, and should links be unguessable or expire?

## About look and sound

- Brand colours, fonts, logo, or a style guide? If not, which direction from `design.md`?
- Playful, premium, nerdy or understated?
- Is the subject's own brand the star, or the sender's?
- Which output formats: email GIF, social MP4, web page, print stills? Which aspect ratios? (9:16 is the default. 4:5 suits feeds. 1:1 suits a summary card.)
- Music: do they have a track, or want a prompt written for them? Any length limit for the platform?
- Do they want a call to action on the last slide? Where does it point, and does that URL exist yet?

## Data-mining prompts

Questions to put to the data itself. You'll pull far more than you use.

**Volume**

- Totals, counts, units, sessions, minutes, distance. Which is the most impressive for this subject?

**Growth**

- Change versus last period. Which month grew the most?

**Rank**

- Percentile within the peer group on 3–5 metrics. Keep the best honest one or two.

**Heroes**

- The top item by volume, and by growth.
- The item that's #2 but with a twist, such as a high price or a new arrival.

**Face-offs**

- Two items that are nearly tied, or very lopsided. Variants, sizes, flavours, colours, channels, countries.

**Discovery**

- The top search term, referrer, channel or first touch.
- A surprising one, such as a competitor's name, a typo, or another language.

**Time**

- The best day, best hour, best weekday, longest streak, quietest period.
- Seasonality: what the peak lines up with (a holiday, a launch, an event).

**Behaviour**

- Repeat rate, time between visits, and basket pairings.
- Where people are: countries, cities, languages.

**People and effort**

- Hours saved, tasks done, messages sent, changes made. Group events into tasks; don't count raw clicks.

**Firsts and records**

- First sale in a new country, a personal best, a milestone crossed (the 100,000th order).

**Weird and wonderful**

- The longest name, the oddest search, the most-returned item (only if it's kind).
