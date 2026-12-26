# ChatGPT chat — Website Feedback

Share link: https://chatgpt.com/share/6b2feeec-8638-83ee-aeeb-2832e5e193c5

## User

[https://heerlalala.github.io/filesure-company-search/](https://heerlalala.github.io/filesure-company-search/)

go through this and tell me what d you feel lacks

## ChatGPT

I went through the live FileSure page. My initial reaction: **the core proposition is good, but the experience needs to feel more like a dependable company-verification tool and less like a basic database search page.**

The strongest part is the positioning:

> Find any company, even if the name is spelt wrong.

That's clear, practical, and immediately communicates the product's differentiator.

I would focus on three things: **trust, search intelligence, and the quality of the results experience.**

## ChatGPT

I went through the live FileSure page. My initial reaction: **the core proposition is good, but the experience needs to feel more like a dependable company-verification tool and less like a basic database search page.**

The strongest part is the positioning:

> Find any company, even if the name is spelt wrong.

That's clear, practical, and immediately communicates the product's differentiator.

I would focus on three things: **trust, search intelligence, and the quality of the results experience.**

## 1. What I think is lacking

### A. The page doesn't establish enough trust

This is the biggest issue.

You're dealing with company information, which people may use for:
- Vendor verification.
- Business partnerships.
- Financial due diligence.
- Checking whether a company is active.
- Identifying the correct legal entity.

The interface needs to communicate that the information is reliable.

**What I'd add:**
- A clear data-source indicator (MCA/company registry).
- Last updated date.
- Number of companies indexed.
- Whether the data is verified or supplied through an uploaded dataset.
- A clear distinction between active, struck-off and other company statuses.

A user should feel confident relying on the information.

### B. Search needs to feel intelligent

Your spelling-tolerance feature is potentially the strongest differentiator.

But don't just make it a search bar.

Consider these experiences:

| User searches | Expected experience |
|---|---|
| Reliance Industires | Find Reliance Industries |
| Tata | Show relevant Tata entities |
| Old company name | Find its current legal identity |
| CIN | Exact company match |
| Partial company name | Suggest likely matches |

I'd also introduce a small label explaining why a result matched:

- Exact match
- Similar spelling
- Previous company name
- CIN match

This makes the search feel considerably smarter.

### C. Results need more information hierarchy

This is where I would invest heavily.

A company search result shouldn't just be a name and a few details.

It should immediately help users distinguish between companies with similar names.

I'd structure each result like this:

<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Reliance Industries Limited**
    <badge color="success">Active</badge>
  </row>
  <text color="secondary" size="xs">Exact name match</text>
  <divider color="subtle"/>
  <grid columns={2} gap={3}>
    <grid-item>
      <text color="secondary" size="xs">CIN</text>
      **L17110MH1973PLC019786**
    </grid-item>
    <grid-item>
      <text color="secondary" size="xs">Incorporated</text>
      **1973**
    </grid-item>
    <grid-item>
      <text color="secondary" size="xs">Company type</text>
      **Public limited**
    </grid-item>
    <grid-item>
      <text color="secondary" size="xs">Registered state</text>
      **Maharashtra**
    </grid-item>
  </grid>
  <divider color="subtle"/>
  <row align="center" justify="between">
    <text color="secondary" size="xs">Registered company details</text>
    <text weight="semibold" color="default" size="sm">View company profile →</text>
  </row>
</box>
<caption>Illustrative result-card design, not a live search result.</caption>

The most important thing is that users should be able to distinguish two similarly named companies without opening both profiles.

## 2. Features I'd introduce

These would elevate the product beyond a conventional company lookup.

<box gap={3}>
  <row align=start gap={3}>
    <AsyncImage query="minimal enterprise software search autocomplete dropdown user interface" aspectRatio="1:1" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **Smart search suggestions**

      Show likely matches as users type. Highlight the matching text and explain why each result appears.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="enterprise SaaS data table comparison dashboard clean interface" aspectRatio="1:1" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **Compare companies**

      Allow users to select two or three companies and compare their registration status, incorporation dates, locations and directors.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="modern enterprise analytics dashboard search history recent activity UI" aspectRatio="1:1" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **Recent searches**

      Save search history locally or to an account, so users can revisit companies without searching again.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="modern enterprise data filtering sidebar dashboard interface" aspectRatio="1:1" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **Advanced filters**

      Include state, city, company status, company type and incorporation year, with visible active-filter chips.
    </box>
  </row>
</box>

## 3. Visual and UX improvements

Here is where I would be quite particular.

| Current direction | What I'd elevate |
|---|---|
| Basic search interface | Strong search-first layout |
| Simple filters | Structured filter panel |
| Loading companies | Skeleton loading states |
| Generic empty space | Helpful search suggestions |
| Basic result listing | Information-rich result cards |
| Dataset information at bottom | Visible data provenance |
| CSV upload tip | Proper import experience |

A few specific details:

1. **Search bar:** Make it the visual centre of the page. Add a keyboard shortcut such as `/` to focus it.
2. **Loading:** Never leave users staring at "Loading companies…". Use skeleton rows.
3. **No results:** Offer spelling alternatives and suggestions rather than simply showing an empty state.
4. **Mobile:** Ensure filters become a drawer and results remain readable.
5. **CSV upload:** Give users a dedicated upload area, file validation, column mapping and a successful-import summary.

## 4. Something important about the product itself

I looked at the broader FileSure offering as well.

FileSure already positions itself around Indian company intelligence, including company records, directors, filings, financial information and compliance data. <Cite refs={["turn384905search0","turn419841search0","turn419841search2"]}/>

That means this search experience shouldn't feel like an isolated utility.

It should feel like the entry point into a much bigger company-intelligence platform.

I'd design the experience around this journey:

<box border radius="lg" padding={3} gap={2} align="center">
  <box background="rgba(59,130,246,0.09)" radius="md" padding={3} width="100%" align="center">
    **01. Discover**

    <text color="secondary" size="xs">Search by name, CIN or previous name</text>
  </box>
  <icon name="arrow-down" color="secondary" size="lg"/>
  <box background="rgba(59,130,246,0.09)" radius="md" padding={3} width="100%" align="center">
    **02. Identify**

    <text color="secondary" size="xs">Find the correct legal entity</text>
  </box>
  <icon name="arrow-down" color="secondary" size="lg"/>
  <box background="rgba(59,130,246,0.09)" radius="md" padding={3} width="100%" align="center">
    **03. Verify**

    <text color="secondary" size="xs">Review registration and company details</text>
  </box>
  <icon name="arrow-down" color="secondary" size="lg"/>
  <box background="rgba(59,130,246,0.09)" radius="md" padding={3} width="100%" align="center">
    **04. Investigate**

    <text color="secondary" size="xs">Explore directors, filings and financials</text>
  </box>
</box>

## 5. My redesign priority

If I were taking this forward, I'd prioritise these:

| Priority | Improvement | Impact |
|---|---|---|
| 1 | Search and autocomplete | Very high |
| 2 | Result-card redesign | Very high |
| 3 | Trust and data provenance | Very high |
| 4 | Empty and loading states | High |
| 5 | Advanced filtering | High |
| 6 | Company comparison | High |
| 7 | Search history | Medium |
| 8 | CSV import experience | Medium |

## My honest verdict

The idea is useful. The differentiator is already there. But the experience needs to communicate more intelligence and authority.

I wouldn't turn this into a flashy dashboard with graphs everywhere. That's the wrong direction.

I'd aim for something closer to a premium financial research tool: restrained typography, excellent search interactions, precise data hierarchy, subtle colours, clear statuses and exceptionally good usability.

**One limitation:** I could inspect the published page's accessible content, but its interactive company results weren't exposed in the page capture. So I don't want to pretend I've tested every search, filter or CSV interaction.

**One question that changes my redesign direction:** Is this supposed to be a standalone company-search product, or is it a prototype of the actual FileSure company-search experience that will eventually connect to its larger platform?

## ChatGPT

## 1. What I think is lacking

### A. The page doesn't establish enough trust

This is the biggest issue.

You're dealing with company information, which people may use for:
- Vendor verification.
- Business partnerships.
- Financial due diligence.
- Checking whether a company is active.
- Identifying the correct legal entity.

The interface needs to communicate that the information is reliable.

**What I'd add:**
- A clear data-source indicator (MCA/company registry).
- Last updated date.
- Number of companies indexed.
- Whether the data is verified or supplied through an uploaded dataset.
- A clear distinction between active, struck-off and other company statuses.

A user should feel confident relying on the information.

### B. Search needs to feel intelligent

Your spelling-tolerance feature is potentially the strongest differentiator.

But don't just make it a search bar.

Consider these experiences:

| User searches | Expected experience |
|---|---|
| Reliance Industires | Find Reliance Industries |
| Tata | Show relevant Tata entities |
| Old company name | Find its current legal identity |
| CIN | Exact company match |
| Partial company name | Suggest likely matches |

I'd also introduce a small label explaining why a result matched:

- Exact match
- Similar spelling
- Previous company name
- CIN match

This makes the search feel considerably smarter.

### C. Results need more information hierarchy

This is where I would invest heavily.

A company search result shouldn't just be a name and a few details.

It should immediately help users distinguish between companies with similar names.

I'd structure each result like this:

<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Reliance Industries Limited**
    <badge color="success">Active</badge>
  </row>
  <text color="secondary" size="xs">Exact name match</text>
  <divider color="subtle"/>
  <grid columns={2} gap={3}>
    <grid-item>
      <text color="secondary" size="xs">CIN</text>
      **L17110MH1973PLC019786**
    </grid-item>
    <grid-item>
      <text color="secondary" size="xs">Incorporated</text>
      **1973**
    </grid-item>
    <grid-item>
      <text color="secondary" size="xs">Company type</text>
      **Public limited**
    </grid-item>
    <grid-item>
      <text color="secondary" size="xs">Registered state</text>
      **Maharashtra**
    </grid-item>
  </grid>
  <divider color="subtle"/>
  <row align="center" justify="between">
    <text color="secondary" size="xs">Registered company details</text>
    <text weight="semibold" color="default" size="sm">View company profile →</text>
  </row>
</box>
<caption>Illustrative result-card design, not a live search result.</caption>

The most important thing is that users should be able to distinguish two similarly named companies without opening both profiles.

## 2. Features I'd introduce

These would elevate the product beyond a conventional company lookup.

<box gap={3}>
  <row align=start gap={3}>
    <AsyncImage query="minimal enterprise software search autocomplete dropdown user interface" aspectRatio="1:1" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **Smart search suggestions**

      Show likely matches as users type. Highlight the matching text and explain why each result appears.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="enterprise SaaS data table comparison dashboard clean interface" aspectRatio="1:1" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **Compare companies**

      Allow users to select two or three companies and compare their registration status, incorporation dates, locations and directors.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="modern enterprise analytics dashboard search history recent activity UI" aspectRatio="1:1" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **Recent searches**

      Save search history locally or to an account, so users can revisit companies without searching again.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="modern enterprise data filtering sidebar dashboard interface" aspectRatio="1:1" maxWidth="104px"/>
    <box flex="1" gap={1}>
      **Advanced filters**

      Include state, city, company status, company type and incorporation year, with visible active-filter chips.
    </box>
  </row>
</box>

## 3. Visual and UX improvements

Here is where I would be quite particular.

| Current direction | What I'd elevate |
|---|---|
| Basic search interface | Strong search-first layout |
| Simple filters | Structured filter panel |
| Loading companies | Skeleton loading states |
| Generic empty space | Helpful search suggestions |
| Basic result listing | Information-rich result cards |
| Dataset information at bottom | Visible data provenance |
| CSV upload tip | Proper import experience |

A few specific details:

1. **Search bar:** Make it the visual centre of the page. Add a keyboard shortcut such as `/` to focus it.
2. **Loading:** Never leave users staring at "Loading companies…". Use skeleton rows.
3. **No results:** Offer spelling alternatives and suggestions rather than simply showing an empty state.
4. **Mobile:** Ensure filters become a drawer and results remain readable.
5. **CSV upload:** Give users a dedicated upload area, file validation, column mapping and a successful-import summary.

## 4. Something important about the product itself

I looked at the broader FileSure offering as well.

FileSure already positions itself around Indian company intelligence, including company records, directors, filings, financial information and compliance data. <Cite refs={["turn384905search0","turn419841search0","turn419841search2"]}/>

That means this search experience shouldn't feel like an isolated utility.

It should feel like the entry point into a much bigger company-intelligence platform.

I'd design the experience around this journey:

<box border radius="lg" padding={3} gap={2} align="center">
  <box background="rgba(59,130,246,0.09)" radius="md" padding={3} width="100%" align="center">
    **01. Discover**

    <text color="secondary" size="xs">Search by name, CIN or previous name</text>
  </box>
  <icon name="arrow-down" color="secondary" size="lg"/>
  <box background="rgba(59,130,246,0.09)" radius="md" padding={3} width="100%" align="center">
    **02. Identify**

    <text color="secondary" size="xs">Find the correct legal entity</text>
  </box>
  <icon name="arrow-down" color="secondary" size="lg"/>
  <box background="rgba(59,130,246,0.09)" radius="md" padding={3} width="100%" align="center">
    **03. Verify**

    <text color="secondary" size="xs">Review registration and company details</text>
  </box>
  <icon name="arrow-down" color="secondary" size="lg"/>
  <box background="rgba(59,130,246,0.09)" radius="md" padding={3} width="100%" align="center">
    **04. Investigate**

    <text color="secondary" size="xs">Explore directors, filings and financials</text>
  </box>
</box>

## 5. My redesign priority

If I were taking this forward, I'd prioritise these:

| Priority | Improvement | Impact |
|---|---|---|
| 1 | Search and autocomplete | Very high |
| 2 | Result-card redesign | Very high |
| 3 | Trust and data provenance | Very high |
| 4 | Empty and loading states | High |
| 5 | Advanced filtering | High |
| 6 | Company comparison | High |
| 7 | Search history | Medium |
| 8 | CSV import experience | Medium |

## My honest verdict

The idea is useful. The differentiator is already there. But the experience needs to communicate more intelligence and authority.

I wouldn't turn this into a flashy dashboard with graphs everywhere. That's the wrong direction.

I'd aim for something closer to a premium financial research tool: restrained typography, excellent search interactions, precise data hierarchy, subtle colours, clear statuses and exceptionally good usability.

**One limitation:** I could inspect the published page's accessible content, but its interactive company results weren't exposed in the page capture. So I don't want to pretend I've tested every search, filter or CSV interaction.

**One question that changes my redesign direction:** Is this supposed to be a standalone company-search product, or is it a prototype of the actual FileSure company-search experience that will eventually connect to its larger platform?

## User

# Company search

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Saturday, 26 December at 11:59 pm India time**.

## The task: build a company search

People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

[**Download the company list (CSV)**](https://careers.filesure.in/public/data/companies.csv)



Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



**Design counts as much as the code.** Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats. For Claude Code, Cursor or another editor, export the chat history, put the files in your repository and link to that folder.
4. **A video, 10 minutes or less,** with your screen, face and voice. Show the page working, explain one design decision you are proud of, walk through the code, and show at least one place the AI got something wrong and how you caught it.

**Without the AI chats and the video, the project is not reviewed.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll search for misspelt names, old names and near-twins.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

## ChatGPT

This changes my assessment significantly. Now that I can see the actual take-home assignment, I understand what FileSure is testing.

**You're not being asked to build a complete company-intelligence platform. You're being asked to build an exceptionally good fuzzy company-search experience over 600 fictional Indian companies.**

And there's an important distinction: the reviewers are evaluating both the product you build and how you use AI to build it.

I would therefore change some of my earlier recommendations. For example, director profiles, financial analytics and filing exploration are outside the assignment's scope. Adding them would consume time without necessarily improving your evaluation.

## 1. What FileSure is actually evaluating

| Requirement | What your implementation must demonstrate |
|---|---|
| Fuzzy search | Finds misspellings and near matches |
| Old names | Searches historical company names |
| Company number | Supports exact and partial identification |
| Similar companies | Makes near-identical names distinguishable |
| Filters | State and company status |
| Empty results | Explains why nothing matched and suggests alternatives |
| Long input | Handles unusually long search queries gracefully |
| Responsive design | Works properly on mobile and desktop |

The central challenge is not making a search bar. It's making the search results trustworthy, understandable and useful.

## ChatGPT

This changes my assessment significantly. Now that I can see the actual take-home assignment, I understand what FileSure is testing.

**You're not being asked to build a complete company-intelligence platform. You're being asked to build an exceptionally good fuzzy company-search experience over 600 fictional Indian companies.**

And there's an important distinction: the reviewers are evaluating both the product you build and how you use AI to build it.

I would therefore change some of my earlier recommendations. For example, director profiles, financial analytics and filing exploration are outside the assignment's scope. Adding them would consume time without necessarily improving your evaluation.

## 1. What FileSure is actually evaluating

| Requirement | What your implementation must demonstrate |
|---|---|
| Fuzzy search | Finds misspellings and near matches |
| Old names | Searches historical company names |
| Company number | Supports exact and partial identification |
| Similar companies | Makes near-identical names distinguishable |
| Filters | State and company status |
| Empty results | Explains why nothing matched and suggests alternatives |
| Long input | Handles unusually long search queries gracefully |
| Responsive design | Works properly on mobile and desktop |

The central challenge is not making a search bar. It's making the search results trustworthy, understandable and useful.

## 2. What I noticed on your current implementation

I reopened your published page with the assignment in mind.

<box border radius="lg" padding={3} gap={2}>
  <row align="center" justify="between">
    **Your current first-screen structure**
    <badge color="success">Good foundation</badge>
  </row>
  <text color="secondary" size="xs">Based on the published page's accessible content</text>
  1. FileSure branding
  2. "Find any company, even if the name is spelt wrong."
  3. Search by current name, old name or CIN
  4. State and status filters
  5. Dataset information
  6. CSV replacement tip
  <divider color="subtle"/>
  **My observation:** The page communicates its purpose clearly. However, the accessible page capture currently shows "Loading companies…" rather than populated results. That makes loading and failure-state testing particularly important.
</box>

I would not discard your current direction. I would improve it.

## 3. The five things I'd make exceptional

**1. Search intelligence**

Don't rely on basic substring matching. Use a proper fuzzy-matching algorithm, normalise company names, and search across current names, previous names and CINs.

**2. Near-twin differentiation**

This is a critical test. If two companies have almost identical names, the user must immediately see their CIN, state, status and incorporation date (if available in the CSV).

**3. Search feedback**

Show why a result matched. For example, distinguish a spelling correction from an old-name match.

**4. Empty states**

A zero-result screen should suggest:
- Check the spelling.
- Try a shorter company name.
- Search using CIN.
- Remove active filters.

**5. Professional visual design**

Use FileSure's actual brand identity as a reference. Its public positioning emphasises reliable company data and traceability to MCA records. <Cite refs={["turn878118search1","turn878118search0"]}/>

The assignment should feel like a natural extension of that product.

## 4. Your testing checklist

Before submitting, I would personally test these cases:

{@body const tests = ["Exact company name","Misspelt company name","Previous company name","Exact CIN","Partial CIN","Two companies with almost identical names","Company name with different capitalisation","Company name with extra spaces","No matching company","No results after applying filters","Very long search input","Mobile layout","Clear and reset filters","CSV loading failure"]}
{@body const [done,setDone] = DIL.useState([])}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Acceptance testing**
    <title size="xl" color="default" tabularNums>{done.length}/{tests.length}</title>
  </row>
  <box background="surface-tertiary" height="7px" radius="full" clip>
    <box background="#16A34A" height="7px" radius="full" width={`${done.length/tests.length*100}%`}/>
  </box>
  {#each tests as test,i}
    <checkbox key={i} checked={done.includes(i)} onChange={v=>setDone(old=>v?[...old,i]:old.filter(x=>x!==i))}>{test}</checkbox>
  {/each}
</box>

## 5. What I would NOT waste time building

- Login and signup.
- User accounts.
- Director dashboards.
- Financial analytics.
- Company comparison tools.
- Payment systems.
- Unnecessary animations.

You have approximately three hours of expected project scope. Every feature should improve one of the evaluation criteria.

## 6. One thing I want you to understand about the submission

The AI conversation and video requirements are not administrative extras.

They are part of the assessment.

You should be able to explain:
- Why you chose your fuzzy-search algorithm.
- How you handle old company names.
- How you avoid misleading matches.
- How you tested the results.
- What AI initially got wrong.
- How you corrected it.

**My recommendation:** Aim for a small, polished, technically sound product rather than a large product with superficial functionality.

And I can help you take this one step further: audit your actual implementation against the CSV and the assignment's evaluation criteria, including identifying search bugs and missing edge cases. That would require inspecting the repository and dataset, not just the published page.

## ChatGPT

## 2. What I noticed on your current implementation

I reopened your published page with the assignment in mind.

<box border radius="lg" padding={3} gap={2}>
  <row align="center" justify="between">
    **Your current first-screen structure**
    <badge color="success">Good foundation</badge>
  </row>
  <text color="secondary" size="xs">Based on the published page's accessible content</text>
  1. FileSure branding
  2. "Find any company, even if the name is spelt wrong."
  3. Search by current name, old name or CIN
  4. State and status filters
  5. Dataset information
  6. CSV replacement tip
  <divider color="subtle"/>
  **My observation:** The page communicates its purpose clearly. However, the accessible page capture currently shows "Loading companies…" rather than populated results. That makes loading and failure-state testing particularly important.
</box>

I would not discard your current direction. I would improve it.

## 3. The five things I'd make exceptional

**1. Search intelligence**

Don't rely on basic substring matching. Use a proper fuzzy-matching algorithm, normalise company names, and search across current names, previous names and CINs.

**2. Near-twin differentiation**

This is a critical test. If two companies have almost identical names, the user must immediately see their CIN, state, status and incorporation date (if available in the CSV).

**3. Search feedback**

Show why a result matched. For example, distinguish a spelling correction from an old-name match.

**4. Empty states**

A zero-result screen should suggest:
- Check the spelling.
- Try a shorter company name.
- Search using CIN.
- Remove active filters.

**5. Professional visual design**

Use FileSure's actual brand identity as a reference. Its public positioning emphasises reliable company data and traceability to MCA records. <Cite refs={["turn878118search1","turn878118search0"]}/>

The assignment should feel like a natural extension of that product.

## 4. Your testing checklist

Before submitting, I would personally test these cases:

{@body const tests = ["Exact company name","Misspelt company name","Previous company name","Exact CIN","Partial CIN","Two companies with almost identical names","Company name with different capitalisation","Company name with extra spaces","No matching company","No results after applying filters","Very long search input","Mobile layout","Clear and reset filters","CSV loading failure"]}
{@body const [done,setDone] = DIL.useState([])}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Acceptance testing**
    <title size="xl" color="default" tabularNums>{done.length}/{tests.length}</title>
  </row>
  <box background="surface-tertiary" height="7px" radius="full" clip>
    <box background="#16A34A" height="7px" radius="full" width={`${done.length/tests.length*100}%`}/>
  </box>
  {#each tests as test,i}
    <checkbox key={i} checked={done.includes(i)} onChange={v=>setDone(old=>v?[...old,i]:old.filter(x=>x!==i))}>{test}</checkbox>
  {/each}
</box>

## 5. What I would NOT waste time building

- Login and signup.
- User accounts.
- Director dashboards.
- Financial analytics.
- Company comparison tools.
- Payment systems.
- Unnecessary animations.

You have approximately three hours of expected project scope. Every feature should improve one of the evaluation criteria.

## 6. One thing I want you to understand about the submission

The AI conversation and video requirements are not administrative extras.

They are part of the assessment.

You should be able to explain:
- Why you chose your fuzzy-search algorithm.
- How you handle old company names.
- How you avoid misleading matches.
- How you tested the results.
- What AI initially got wrong.
- How you corrected it.

**My recommendation:** Aim for a small, polished, technically sound product rather than a large product with superficial functionality.

And I can help you take this one step further: audit your actual implementation against the CSV and the assignment's evaluation criteria, including identifying search bugs and missing edge cases. That would require inspecting the repository and dataset, not just the published page.

## User

write a prompt for claude

## ChatGPT

Use this as your prompt in Claude. It is designed to make Claude act as a **senior product designer, UX researcher and frontend engineer**, with the actual FileSure assignment as its brief.

<WritingBlock id="63821" variant="document"># FILESURE — PRODUCT EXPERIENCE & UX REDESIGN

Act as a senior product designer, UX architect and frontend engineer who has built premium B2B SaaS products, financial research platforms and data-intensive search applications.

I have built a first version of FileSure's Company Search application.

Live website: https://heerlalala.github.io/filesure-company-search/

Your task is to audit the existing experience and elevate it into a polished, production-quality company search product.

**IMPORTANT: Do not start coding immediately. First inspect the existing implementation, understand its functionality and identify what needs improvement. Then execute the redesign.**

## 1. PRODUCT CONTEXT

FileSure (filesure.in) is a platform containing official records of Indian companies and LLPs, including:

- Company master data
- Directors
- Financial information
- MCA filings
- Original MCA documents

The current assignment is to build a company search experience over a dataset of 600 fictional Indian companies.

The primary users are:
- Chartered Accountants
- Lawyers
- Business owners
- Finance professionals
- People conducting company verification

These users value accuracy, speed, clarity and reliability.

The product should feel like a serious financial and legal research tool, not a generic search website or a student project.

## 2. CORE FUNCTIONAL REQUIREMENTS

The application MUST support:

1. Searching by current company name.
2. Searching by previous company names.
3. Searching by CIN/company registration number.
4. Finding companies despite spelling mistakes.
5. Identifying and distinguishing companies with similar names.
6. Filtering by state.
7. Filtering by company status.
8. Handling empty searches, incorrect searches and very long queries.
9. Providing useful suggestions when no results are found.

Do not compromise existing working functionality while redesigning.

## 3. DESIGN DIRECTION

I want a premium, restrained, sophisticated B2B interface.

Design references in terms of product quality:
- Linear: information hierarchy and interaction quality.
- Stripe: clarity, typography and spacing.
- Bloomberg: information density and professional credibility.
- Ramp: modern enterprise product aesthetics.

Do not directly copy any of these products.

### Visual language

- Minimal and intentional.
- Excellent typography.
- Strong information hierarchy.
- Generous but purposeful spacing.
- Restrained colour palette.
- Subtle borders and shadows.
- Consistent corner radii.
- Precise alignment.
- Professional iconography.
- Smooth, purposeful micro-interactions.

Avoid:
- Excessive gradients.
- Decorative illustrations.
- Unnecessary glassmorphism.
- Oversized headings.
- Random floating cards.
- Excessive rounded elements.
- Generic AI-generated dashboard aesthetics.
- Animations that slow down the experience.

The result should look credible enough to launch on filesure.in tomorrow.

## 4. SEARCH EXPERIENCE — THE MOST IMPORTANT PART

Treat search as the heart of this product.

Design an excellent search experience with:

- Prominent search input.
- Clear placeholder text.
- Search by company name, old name or CIN.
- Instant suggestions where appropriate.
- Keyboard accessibility.
- Clear search action.
- Searchable result feedback.
- Loading states.
- Empty states.
- Error states.

### Search matching

Use a proper fuzzy-search strategy.

Consider:
- Normalisation of company names.
- Case-insensitive matching.
- Extra spaces and punctuation.
- Typographical errors.
- Partial matches.
- Previous company names.
- Exact CIN matching.
- Similarity scoring and ranking.

Use an appropriate established library such as Fuse.js if it fits the existing architecture.

Do not implement a superficial fuzzy search that simply returns unrelated companies.

Every result should be relevant and explainable.

Where appropriate, communicate the reason for the match:

- Exact match
- Similar spelling
- Previous name match
- Company number match

## 5. COMPANY RESULT DESIGN

Results must make it easy to distinguish between companies with similar names.

Show available information from the actual dataset, such as:

- Registered company name.
- CIN.
- Previous company name, when relevant.
- Company status.
- State.
- Incorporation date, if available.
- Company type, if available.

Use a strong information hierarchy.

Users should not have to open several results to identify the correct company.

Do not invent company information or hardcode fictional company records into the UI.

## 6. FILTER EXPERIENCE

Create a clean filtering experience for:

- State.
- Company status.

Include:
- Visible selected filters.
- Clear individual filters.
- Reset all filters.
- Result count.
- Sensible mobile filter behaviour.

Filters must work together with the search query.

## 7. EMPTY, LOADING AND ERROR STATES

These states are part of the product, not afterthoughts.

Design them properly.

Examples:

Empty search:
Give users a clear starting point and explain what they can search.

No results:
Explain that no matching companies were found and suggest alternative search approaches.

Loading:
Use skeleton states rather than awkward loading text.

Error:
Explain what failed and provide a retry action.

Very long input:
Handle it gracefully without breaking the layout or application.

## 8. RESPONSIVE DESIGN

The experience must be excellent on both desktop and mobile.

Desktop:
- Efficient use of available width.
- Clear search and results hierarchy.
- Well-structured filters.
- Readable company information.

Mobile:
- Responsive search input.
- Easy-to-use filters.
- Readable result cards.
- No horizontal overflow.
- Appropriate touch targets.
- Proper spacing.

Do not simply shrink the desktop layout.

Design the mobile experience intentionally.

## 9. TECHNICAL REQUIREMENTS

Before changing anything:

1. Inspect the GitHub repository.
2. Understand the current framework and file structure.
3. Inspect how the CSV is loaded.
4. Understand the existing search algorithm.
5. Identify existing bugs and functional limitations.
6. Preserve working functionality wherever possible.

Then implement the improvements.

Requirements:

- Use the existing architecture unless there is a strong technical reason to change it.
- Keep the code clean and maintainable.
- Avoid unnecessary dependencies.
- Ensure all 600 records are handled correctly.
- Handle CSV loading failures.
- Avoid blocking the UI during search.
- Ensure filters and search work together.
- Maintain accessibility.
- Avoid console errors.
- Do not introduce fake functionality.
- Do not break the existing GitHub Pages deployment.

Do not change the dataset or invent records.

## 10. TESTING AND VALIDATION

Test the actual application against the dataset.

At minimum, verify:

- Exact name searches.
- Misspelt company names.
- Old company names.
- CIN searches.
- Partial CIN searches.
- Similar company names.
- Case-insensitive searches.
- Extra spaces.
- No-result searches.
- Long inputs.
- Multiple active filters.
- Clearing filters.
- Mobile responsiveness.
- CSV loading errors.

Check whether the results are actually correct, not merely whether something appears on screen.

If a test fails, fix it before considering the work complete.

## 11. WORKING STYLE

I want you to work like a senior engineer collaborating with a product designer.

Follow this sequence:

PHASE 1 — AUDIT
Inspect the existing application and identify the biggest UX, visual and technical weaknesses.

PHASE 2 — REDESIGN
Establish the visual system, layout, typography, spacing and component hierarchy.

PHASE 3 — IMPLEMENT
Make the changes directly in the existing project.

PHASE 4 — VALIDATE
Test the actual search functionality and responsive layouts.

PHASE 5 — REPORT
Summarise:
- What you changed.
- Why you changed it.
- What functionality you preserved.
- What bugs you discovered and fixed.
- What search tests you performed.
- Anything that remains incomplete.

### IMPORTANT WORKING RULES

- Do not just give me recommendations. Implement them.
- Do not replace the application with a static mockup.
- Do not remove working functionality to make the UI look cleaner.
- Do not add features outside the assignment unless they directly improve the required experience.
- Do not claim something works without testing it.
- Do not rewrite the entire codebase unnecessarily.
- Make deliberate design decisions rather than blindly following generic SaaS templates.
- If you find a better solution than my initial direction, explain why and implement it.

## THE FINAL STANDARD

Imagine a Chartered Accountant opening FileSure for the first time to verify a company before an important business decision.

Within seconds, they should understand how to search, trust the information presented, distinguish between similar companies and confidently identify the correct legal entity.

That is the experience I want to build.

**Prioritise accuracy, usability, visual quality and professional credibility over unnecessary features.**</WritingBlock>

### One instruction before you use Claude

Give Claude access to your actual GitHub repository and the CSV dataset, not just the live URL.

The live URL helps it understand the current experience, but the repository and dataset are essential for auditing and improving the actual implementation.

**My advice:** Don't let Claude redesign everything blindly. Make it inspect the existing code first, preserve what works, and improve what doesn't. That's also a much better story to explain in your FileSure interview.

## User

also what if it runs out of token in the middle only

## ChatGPT

That's a very real possibility, especially when Claude is inspecting a repository, analysing a CSV and implementing a complete redesign.

The solution is to make Claude work in **small, recoverable phases rather than one enormous task**.

Add this section at the very end of your existing prompt:

<WritingBlock id="72519" variant="standard">## 12. TOKEN LIMITS, CONTINUITY AND RECOVERY PROTOCOL

This is a critical instruction.

You may encounter context-window limits, token exhaustion or interrupted sessions while working on this project.

I do not want the project to be left half-completed or lose track of previous decisions.

Follow these rules:

### A. Work in independent phases

Break the project into manageable stages:

1. Repository and dataset audit.
2. Search functionality audit.
3. UX and design system.
4. Main interface implementation.
5. Search and filtering improvements.
6. Responsive design.
7. Testing and bug fixing.
8. Final deployment verification.

Do not attempt to complete everything in one response.

### B. Maintain a PROJECT_STATUS.md file

Create and continuously update a file named PROJECT_STATUS.md in the project root.

It must contain:

- Project objective.
- Existing architecture.
- Files inspected.
- Files modified.
- Features completed.
- Features pending.
- Bugs discovered.
- Bugs fixed.
- Design decisions and their rationale.
- Tests performed and their outcomes.
- Current deployment status.
- Exact next steps.

Update this file after every major phase, not just at the end.

### C. Before context runs out

If you anticipate running out of context or tokens:

1. Stop starting new tasks.
2. Save all completed code changes.
3. Ensure there are no partially written or corrupted files.
4. Update PROJECT_STATUS.md.
5. Record exactly where you stopped.
6. Give me a concise handoff message explaining how to resume.

Never silently abandon unfinished work.

### D. When a new session starts

If I provide this repository and PROJECT_STATUS.md in a new session:

1. Read PROJECT_STATUS.md first.
2. Inspect the current repository state.
3. Verify which changes were actually implemented.
4. Identify any incomplete work.
5. Continue from the documented next step.

Do not restart the project, repeat completed work or overwrite functioning code unnecessarily.

### E. Git safety

- Do not delete existing project files without a clear reason.
- Do not overwrite working functionality blindly.
- Keep changes incremental.
- Do not push commits or modify the remote repository without my permission.
- Preserve a working state after each major phase.

### F. Communication

At the end of every phase, tell me:

- What was completed.
- What was tested.
- What remains.
- What I should ask you to do next.

If you cannot finish a phase, be transparent about it.

**Your priority is to leave the project in a working, recoverable state at every stopping point.**</WritingBlock>

## My recommended workflow

<list connector="solid" marker="number" gap={2}>
  <list-item>
    **Session 1 — Audit**

    Give Claude the main prompt. Let it inspect the repository, CSV and existing functionality. Get its audit before implementation.
  </list-item>
  <list-item>
    **Session 2 — Build**

    Continue with the approved design direction. Implement the search experience and visual redesign.
  </list-item>
  <list-item>
    **Session 3 — Test**

    Test spelling mistakes, old names, similar companies, filters, empty states and mobile responsiveness.
  </list-item>
  <list-item>
    **Session 4 — Submission**

    Verify GitHub Pages, repository, AI chat history and video requirements.
  </list-item>
</list>

**One important thing:** PROJECT_STATUS.md is a recovery mechanism, not a substitute for Git. Make sure your work is saved locally and periodically committed to Git.

My strongest recommendation: ask Claude to finish one phase completely before moving to the next. That way, even if the context window ends unexpectedly, you won't lose the entire project.

## User

tell him to use all the plgins like hairline markup whatever i have added

## ChatGPT

Add this section to your Claude prompt. It tells Claude to actively use the tools, plugins, skills and design capabilities available in its environment rather than relying only on its default coding ability.

<WritingBlock id="83162" variant="standard">## 13. USE ALL AVAILABLE TOOLS, PLUGINS AND DESIGN CAPABILITIES

I want you to make full use of the tools and capabilities available in your environment.

Before beginning implementation, inspect which tools, plugins, MCP integrations, skills, design systems and frontend capabilities are available to you.

This includes any installed tools or plugins for:

- UI/UX design and interface generation.
- Visual styling and design systems.
- Frontend development.
- Browser automation and visual testing.
- Code inspection and debugging.
- Accessibility checks.
- Responsive layout testing.
- Documentation and code quality.

If tools such as Hairline, Markup or any other installed design and development plugins are available, evaluate and use them where relevant.

### Tool usage rules

1. Discover available tools before starting.
2. Use relevant tools proactively, not just when I explicitly remind you.
3. Use design tools to improve visual quality, not simply generate generic layouts.
4. Use browser tools to inspect the actual running application.
5. Use testing tools to validate real interactions.
6. Use code-analysis tools to catch bugs and unnecessary complexity.
7. Use available documentation or reference skills when needed.
8. Do not duplicate work that an existing tool can perform more effectively.

### Important constraints

- Do not assume a plugin is available without checking.
- Do not claim to have used a tool if you haven't.
- Do not install unnecessary dependencies or tools.
- Do not sacrifice functionality for visual appearance.
- If a tool is unavailable, continue using the best available alternative.
- Explain briefly which tools materially contributed to the implementation.

### Expected outcome

I want you to combine your coding ability with the available design, development and testing ecosystem.

Treat this as a professional product-development workflow, not simply a code-generation exercise.</WritingBlock>

**One distinction:** Claude can only use plugins and integrations actually exposed in its current environment. Mentioning Hairline or Markup in the prompt won't automatically give it access. Ask it to discover them first.

## User

I'll start by cloning your repository and auditing the code, data and search behaviour before changing anything.

The headline so far: 600 records but only 424 unique names. Next I'll measure how well search handles that.

I've finished the audit, and the biggest problem is search accuracy rather than looks. No app code has changed yet.



**Most serious findings**

- Searching "Manthan Logistics Private Limited" returns **148 matches**, though only 7 companies have names starting "Manthan Logistics". The likely cause is that the shared "Private Limited" inflates similarity scores.
- A **CIN that doesn't exist** can return a different company, labelled as a company number match. For someone verifying a legal entity, this is the most dangerous bug.
- Only 424 of the 600 names are unique, so telling namesakes apart is central. The "Similar companies" list sometimes leaves identically named ones out.
- On a 375px phone, **no result is visible** after searching because the headline and filters fill the screen.
- Example chips stay on screen during search, the search box has two clear buttons, and a failed CSV load has no retry.

**What passed:** exact and partial CIN, old names (including a misspelt one), a transposed-letter typo and extra spaces all found the right company. I saw no console errors or horizontal overflow. Keyboard use, screen readers, drag-and-drop and filters in the browser are still untested.



**One change to your brief:** I suggest keeping your search engine instead of adding Fuse.js. It already handles swapped letters and explains which field matched, and the faults are in its scoring rules.



**Tools used:** git, Python and Node scripts for the data and search, Playwright for screenshots, and the unslop detector. Its rule server isn't connected, so that wasn't a full unslop audit.



**What remains:** search fixes, design, interface, mobile, testing and the deployment check.



Download `PROJECT_STATUS.md` and add it to your project root, since my workspace may not carry over to a new session. I haven't pushed anything.



**Next, ask me:** "Do the search accuracy phase." I'll fix the ranking and CIN bugs and turn `test.js` into real pass/fail checks across all 600 records, before any visual redesign.

PROJECT STATUS





next

## ChatGPT

Good. Don't move to the visual redesign yet. **Search accuracy is the most important part of this assignment.** A beautiful interface with incorrect company matches will hurt your evaluation.

Send Claude this:

<WritingBlock id="58291" variant="chat_message">Proceed with **PHASE 2 — SEARCH ACCURACY AND VALIDATION**.

I approve your recommendation to retain the existing search engine rather than introduce Fuse.js.

Your priority is to fix the underlying search logic before touching the visual design.

### 1. Fix the critical bugs

Address these findings:

- "Manthan Logistics Private Limited" returning 148 results instead of appropriately ranked matches.
- Shared suffixes such as "Private Limited", "Limited" and "LLP" artificially inflating similarity scores.
- Non-existent CINs returning unrelated companies.
- Incorrectly labelling fuzzy matches as company number matches.
- Identically named companies being omitted from similar-company results.

### 2. Improve search ranking

Implement a sensible matching hierarchy:

1. Exact CIN match.
2. Exact current company name.
3. Exact previous company name.
4. Strong name match.
5. Typographical/fuzzy match.
6. Partial name match.

Important:
- CIN searches must be strict. Never return a different company as a successful CIN match.
- Do not let common legal suffixes dominate similarity scoring.
- Preserve meaningful words when calculating similarity.
- Handle swapped letters, missing characters, extra spaces and spelling mistakes.
- Make results explainable by showing why each company matched.
- Avoid returning hundreds of irrelevant results.

### 3. Test the entire dataset

There are 600 records. Build automated pass/fail tests covering all 600 records wherever applicable.

Include:
- Exact names.
- Misspellings.
- Previous names.
- CINs.
- Non-existent CINs.
- Duplicate names.
- Near-identical names.
- Partial searches.
- Extra spaces.
- Different capitalisation.
- Empty queries.
- Extremely long queries.

Do not just test a few examples and declare success.

### 4. Verify every fix

Use automated tests and inspect actual search results.

Report:
- What failed before.
- What changed.
- What passes now.
- What still fails.
- Any trade-offs introduced.

Do not hide failed tests or artificially manipulate the results to make the test suite pass.

### 5. Constraints

- Do not redesign the interface yet.
- Do not introduce unnecessary libraries.
- Preserve the existing architecture.
- Do not modify the original CSV.
- Do not remove existing working functionality.
- Do not push to GitHub without my permission.
- Update PROJECT_STATUS.md after completing this phase.

### Definition of done

The search engine should reliably identify the correct company, distinguish near-twins, reject invalid CINs and rank spelling-tolerant matches sensibly.

Once completed, stop and present the test results before proceeding to the visual redesign.</WritingBlock>

**My advice:** Pay particular attention to the invalid CIN bug. For a legal-information product, returning the wrong company is worse than returning no company at all.

Once Claude finishes this phase, bring me its report. We can review the search logic before approving the redesign.

## User

I'll check the name vocabulary first, so the typo thresholds come from your data, then rewrite the scoring and test it against all 600 records.

The old engine is too slow to run the whole suite in one go, so I'll split the baseline into parallel shards. It still covers every record.

Baseline recorded: no exact-name search on the old engine returned only relevant companies (0 of 600). Now the rewrite.

Everything passes except one real bug: "indr" also pulls in "India" companies. I'll fix it, and add a check that typo searches don't drag in unrelated names.

## ChatGPT

Good. Claude has identified and isolated the remaining issue. **Don't move to the UI phase yet.** Search accuracy is the foundation of this assignment.

The `indr` → `India` false-positive is important because it shows the typo matcher is still too permissive with short queries.

Send Claude this:

<WritingBlock id="61482" variant="chat_message">Fix the `indr` → `India` false-positive without breaking legitimate typo matching.

Before changing the scoring:
1. Identify exactly which scoring rule causes this match.
2. Add regression tests for short queries (2–5 characters), including legitimate typos and unrelated words.
3. Ensure short queries require stronger evidence before fuzzy matching.
4. Re-run the complete 600-record test suite, not just the failing example.
5. Recheck exact names, previous names, CINs, invalid CINs, duplicate names, near-twins, transpositions and missing-character typos.

Do not weaken typo detection globally just to eliminate this one false-positive.

When finished, report:
- The root cause.
- The exact scoring changes.
- Before/after results.
- Any remaining false positives or false negatives.
- Confirmation that all 600 records were tested.

Do not start UI redesign or push changes yet.</WritingBlock>

**One thing I want you to watch:** Claude's baseline says 0 of 600 exact-name searches returned only relevant companies. Ask it to explain that metric precisely. It may be measuring a very strict condition, but we should not accept it without understanding what it means.

Once the search tests are clean, we can move to the visual redesign.

## User

[Image attachment]

## ChatGPT

Claude has hit its **free usage limit**. Your work is paused, not necessarily lost.

The screenshot says your free usage resets on **24 December at 4:30 AM**. You can continue then.

### What to do now

Before closing Claude, make sure your work is safe:

1. **Don't start a new implementation session yet.** The search accuracy fix is unfinished.
2. Check whether Claude has saved its changes to the local repository.
3. Make sure `PROJECT_STATUS.md` contains:
   - What has been completed.
   - The remaining `indr` → `India` false-positive.
   - Tests already run and their results.
   - The exact next task.
4. Check Git status so you know which files have changed.

### When Claude's usage resets

Send this:

<WritingBlock id="72641" variant="chat_message">Resume the FileSure project from the current repository state.

First, read PROJECT_STATUS.md and inspect the actual code and Git status. Do not assume previous changes were saved or completed.

Continue from the unfinished search accuracy phase:
1. Fix the `indr` → `India` false-positive.
2. Add regression tests for short queries.
3. Run the complete 600-record validation suite.
4. Explain the earlier baseline metric: why did 0 of 600 exact-name searches return only relevant companies?
5. Update PROJECT_STATUS.md with verified results.

Do not begin UI redesign, change unrelated functionality, or push anything.

Preserve all existing work. Report exactly what changed and what remains.</WritingBlock>

**My recommendation:** Don't upgrade just to finish this assignment. You have a clear stopping point. Let Claude resume with the saved project state, verify the search engine first, and then move to the UI redesign.

## User

All checks pass. Since I tuned against those tests, I'll also try harder typo types I didn't design for, and check the page in a real browser.

The search accuracy phase is finished: the engine now passes all **23,094 checks across the 600 records**, with none failing. Nothing is pushed, so your live site still runs the old search.



**Before and after**, running the same final tests on both engines:

| Check                                            | Old       | New       |
| ------------------------------------------------ | --------- | --------- |
| Exact-name search returns no unrelated companies | 0/600     | 600/600   |
| All identically named companies ranked first     | 582/600   | 600/600   |
| Non-existent CIN returns nothing                 | 2398/2400 | 2400/2400 |
| Previous name found, after exact current names   | 52/90     | 90/90     |
| No namesake left out of the similar list         | 405/600   | 600/600   |

"Manthan Logistics Private Limited" now returns 7 companies instead of 148, with the five exact matches first.



**What changed**

- "Private", "Limited" and "LLP" no longer count towards similarity, and normally every other typed word must match.
- CIN searches accept only an exact number or a literal part of one.
- Each result says why it matched, such as "Exact name", "Similar spelling" or "Previous name match".
- In `index.html` I made only small changes for the new messages and similar-company list, with no redesign.

**What still fails**



These are extra stress tests outside the suite. With two missing letters in one short word, the right company was found 577 of 600 times. With two wrong letters, it was 587 of 600. "Udayan" typed as "Uayn" finds nothing, for example.



**Trade-offs**

- "Private Limited" or "India" alone now returns no results, only a prompt to type more of the name.
- A mistyped CIN gets no "close number" suggestion.
- I removed the old loose matching of scattered letters, so heavily abbreviated input may find nothing.
- The matching thresholds suit this dataset, whose names use only 42 different words. A real company register would need retuning.

**How much to trust the tests:** I tuned the engine against them, so a clean pass doesn't prove it handles every search. I also corrected one wrong expectation in my own test (how an empty search is counted). Try some real searches of your own.



In the browser, at desktop and phone widths, the searches and filters I tried worked with no console errors. The visual problems from the audit, including results hidden below the headline on phones, are still there.



**To apply:** run `git apply changes.patch` in your repository, add `PROJECT_STATUS.md`, then run `node test.js`.



**Next, ask me:** "Do the design system and main interface phase."

PROJECT STATUS

Document·MD

Changes

PATCH

Search

Code·JS

Test

Code·JS

Index

Code·HTML

README

Document·MD

## ChatGPT

Excellent. This is a substantial improvement. The biggest wins are the three critical correctness issues:

- Exact-name searches: **0/600 → 600/600**
- Invalid CIN searches: **2398/2400 → 2400/2400**
- Previous-name searches: **52/90 → 90/90**

There are still limitations with heavily misspelled, abbreviated and very short queries. Don't hide those; they're useful to disclose in your video.

## Next: Design system and main interface

Before redesigning, have Claude apply and verify the search patch. Then let it work on the interface without disturbing the search engine.

Send Claude this:

<WritingBlock id="85317" variant="chat_message">Proceed with Phase 3: Design System and Main Interface for FileSure.

First, inspect the current repository, PROJECT_STATUS.md, changes.patch, and Git status.

**Step 1 — Secure the search improvements**
- Verify that the search accuracy changes are present or apply changes.patch safely.
- Run `node test.js`.
- Confirm all 23,094 checks still pass.
- Do not overwrite or discard existing work.
- Do not push or deploy.

**Step 2 — Audit the current interface**
Inspect the actual application at desktop and mobile widths.
Identify problems with:
- Visual hierarchy
- Search prominence and first-use clarity
- Results visibility above the fold
- Filter placement and usability
- Similar-company presentation
- Match-reason labels
- Empty, loading and error states
- Accessibility and keyboard navigation

**Step 3 — Establish a design system**

Create a consistent, professional B2B design system appropriate for FileSure.

The product should feel:
- Trustworthy and authoritative
- Modern and polished
- Minimal, not decorative
- Efficient for CA firms, lawyers and business owners
- Easy to understand for a first-time visitor

Define typography, colours, spacing, borders, radii, buttons, inputs, cards, badges and responsive behaviour.

**Step 4 — Redesign the main interface**

Prioritise:
1. A clear header and product identity.
2. A prominent company search field.
3. A concise explanation of what users can search.
4. Search results with company name, CIN, state, status and other useful distinguishing information.
5. Clear match-reason labels.
6. Filters for state and company status.
7. A useful similar-companies experience.
8. Helpful empty, loading and error states.
9. A mobile layout where the search results are visible without excessive scrolling.

Fix the existing mobile issue where the headline and filters push results too far down the screen.

**Important constraints**
- Keep the existing HTML/CSS/JavaScript architecture.
- Do not introduce a frontend framework.
- Do not replace the search engine or weaken its matching logic.
- Do not invent company data or features.
- Do not add unnecessary dashboards, director profiles or financial features.
- Keep the interface focused on the assignment.
- Use available design, browser, accessibility and testing tools where genuinely useful. Verify tool availability before claiming usage.

**Step 5 — Validate**
Test at desktop and mobile widths.
Test search, filters, similar companies, empty results and error handling.
Run the full search test suite again.
Check the browser console and for horizontal overflow.

Update PROJECT_STATUS.md with the design changes, test results, known issues and next steps.

Do not push or deploy without my permission.

At the end, show me screenshots and explain the important design decisions so I can confidently explain them in my assignment video.</WritingBlock>

## One important instruction

Don't let Claude turn this into a completely different product. The assignment is a **company search application**, not a full MCA research platform.

The goal now is to make the existing search experience look and feel like a credible commercial product while preserving the accuracy improvements.
