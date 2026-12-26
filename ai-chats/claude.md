# Claude chat — Project continuity and tool usage protocol

Share link: https://claude.ai/share/b435b83b-a46a-43a4-a852-3781a725e1a1

Note: The first user message consists of the 314-line pasted block first, followed by sections 12 and 13.

You said:

Pasted content
9.1 kB • 314 lines
• Formatting may be inconsistent from source

# FILESURE — PRODUCT EXPERIENCE & UX REDESIGN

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
3. Understand the existing search algorithm.
4. Identify existing bugs and functional limitations.
5. Preserve working functionality wherever possible.

[NOTE FROM EXPORTER: the line above is duplicated exactly as extracted; verify against the page if needed. The following continues verbatim.]

Then implement the improvements.

Requirements:

- Use the existing architecture unless there is a strong technical reason to change it.
- Keep the code clean and maintainable.
- Avoid unnecessary dependencies.
- Ensure all 600 records are handled correctly.
- Handle CSV loading failures.
- Do not block the UI during search.
- Ensure filters and search work together.
- Maintain accessibility.
- Ensure accessibility.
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
- Do not just give you recommendations. Implement them.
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

**Prioritise accuracy, usability, visual quality and professional credibility over unnecessary features.**

12.
TOKEN LIMITS, CONTINUITY AND RECOVERY PROTOCOL
This is a critical instruction.
You may encounter context-window limits, token exhaustion or interrupted sessions while working on this project.
I do not want the project to be left half-completed or lose track of previous decisions.
Follow these rules:
A. Work in independent phases
Break the project into manageable stages:
Repository and dataset audit.
Search functionality audit.
UX and design system.
Main interface implementation.
Search and filtering improvements.
Responsive design.
Testing and bug fixing.
Final deployment verification.

Do not attempt to complete everything in one response.
B. Maintain a PROJECT_STATUS.md file
Create and continuously update a file named PROJECT_STATUS.md in the project root.
It must contain:

Project objective.
Existing architecture.
Files inspected.
Files modified.
Features completed.
Features pending.
Bugs discovered.
Bugs fixed.
Design decisions and their rationale.
Tests performed and their outcomes.
Current deployment status.
Exact next steps.

Update this file after every major phase, not just at the end.
C. Before context runs out
If you anticipate running out of context or tokens:

Stop starting new tasks.
Save all completed code changes.
Ensure there are no partially written or corrupted files.
Update PROJECT_STATUS.md.
Record exactly where you stopped.
Give me a concise handoff message explaining how to resume.

Never silently abandon unfinished work.
D. When a new session starts
If I provide this repository and PROJECT_STATUS.md in a new session:

Read PROJECT_STATUS.md first.
Inspect the current repository state.
Verify which changes were actually implemented.
Identify any incomplete work.
Continue from the documented next step.

Do not restart the project, repeat completed work or overwrite functioning code unnecessarily.
E. Git safety

Do not delete existing project files without a clear reason.
Do not overwrite working functionality blindly.
Keep changes incremental.
Do not push commits or modify the remote repository without my permission.
Preserve a working state after each major phase.

F. Communication
At the end of every phase, tell me:

What was completed.
What was tested.
What remains.
What I should ask you to do next.

If you cannot finish a phase, be transparent about it.
Your priority is to leave the project in a working, recoverable state at every stopping point.

USE ALL AVAILABLE TOOLS, PLUGINS AND DESIGN CAPABILITIES
I want you to make full use of the tools and capabilities available in your environment.
Before beginning implementation, inspect which tools, plugins, MCP integrations, skills, design systems and frontend capabilities are available to you.
This includes any installed tools or environment.
This includes any installed tools or plugins for:
UI/UX design and interface generation.
Visual styling and design systems.
Frontend development.
Browser automation and visual testing.
Code inspection and debugging.
Accessibility checks.
Responsive layout testing.
Documentation and code quality.

If tools such as Hairline, Markup or any other installed design and development plugins are available, evaluate and use them where relevant.
Tool usage rules

Discover available tools before starting.
Use relevant tools proactively, not just when I explicitly remind you.
Use design tools to improve visual quality, not simply generate generic layouts.
Use browser tools to inspect the actual running application.
Use testing tools to validate real interactions.
Use code-analysis tools to catch bugs and unnecessary complexity.
Use available documentation or reference skills when needed.
Do not duplicate work that an existing tool can perform more effectively.

Important constraints

Do not assume a plugin is available without checking.
Do not claim to have used a tool if you haven't.
Do not install unnecessary dependencies or tools.
Do not sacrifice functionality for visual appearance.
If a tool is unavailable, continue using the best available alternative.
Explain briefly which tools materially contributed to the implementation.

Expected outcome
I want you to combine your coding ability with the available design, development and testing ecosystem.
Treat this as a professional product-development workflow, not simply a code-generation exercise.

Show less
3 days ago
Dec 23, 11:35 PM

Claude responded: The headline so far: 600 records but only 424 unique names.

I’ll start by cloning your repository and auditing the code, data and search behaviour before changing anything.

Ran 4 commands, read a file

The headline so far: 600 records but only 424 unique names. Next I’ll measure how well search handles that.

Ran 4 commands, read 2 files, and 2 more steps

I’ve finished the audit, and the biggest problem is search accuracy rather than looks. No app code has changed yet.

Most serious findings

Searching “Manthan Logistics Private Limited” returns 148 matches, though only 7 companies have names starting “Manthan Logistics”. The likely cause is that the shared “Private Limited” inflates similarity scores.
A CIN that doesn’t exist can return a different company, labelled as a company number match. For someone verifying a legal entity, this is most dangerous bug.
Only 424 of the 600 names are unique, so telling namesakes apart is central. The “Similar companies” list sometimes leaves identically named ones out.
On a 375px phone, no result is visible after searching because the headline and filters fill the screen.
Example chips stay on screen during search, the search box has two clear buttons, and a failed CSV load has no retry.

What passed: exact and partial CIN, old names (including a misspelt one), a transposed-letter typo and extra spaces all found the right company. I saw no console errors or horizontal overflow. Keyboard use, screen readers, drag-and-drop and filters in the browser are still untested.

One change to your brief: I suggest keeping your search engine instead of adding Fuse.js. It already handles swapped letters and explains which field matched, and the faults are in its scoring rules.

Tools used: git, Python and Node scripts for the data and search, Playwright for screenshots, and the unslop detector. Its rule server isn’t connected, so that wasn’t a full unslop audit.

What remains: search fixes, design, interface, mobile, testing and the deployment check.

Download PROJECT_STATUS.md and add it to your project root, since my workspace may not carry over to a new session. I haven’t pushed anything.

Next, ask me: “Do the search accuracy phase.” I’ll fix the ranking and CIN bugs and turn test.js into real pass/fail checks across all 600 records, before any visual redesign.

PROJECT STATUS
Document
·MD
3 days ago
Dec 23, 11:36 PM

You said: Proceed with PHASE 2 — SEARCH ACCURACY AND VALIDATION.

Proceed with PHASE 2 — SEARCH ACCURACY AND VALIDATION.
I approve your recommendation to retain the existing search engine rather than introduce Fuse.js.
Your priority is to fix the underlying search logic before touching the visual design.
1. Fix the critical bugs
Address these findings:

"Manthan Logistics Private Limited" returning 148 results instead of appropriately ranked matches.
Shared suffixes such as "Private Limited", "Limited" and "LLP" artificially inflating similarity scores.
Non-existent CINs returning unrelated companies.
Incorrectly labelling fuzzy matches as company number matches.
Identically named companies being omitted from similar-company results.
Improve search ranking
Implement a sensible matching hierarchy:
Exact CIN match.
Exact current company name.
Exact previous company name.
Strong name match.
Typographical/fuzzy match.
Partial name match.

Important:

CIN searches must be strict. Never return a different company as a successful CIN match.
Do not let common legal suffixes dominate similarity scoring.
Preserve meaningful words when calculating similarity.
Handle swapped letters, missing characters, extra spaces and spelling mistakes.
Make results explainable by showing why each company matched.
Avoid returning hundreds of irrelevant results.
Test the entire dataset
There are 600 records. Build automated pass/fail tests covering all 600 records wherever applicable.
Include:
Exact names.
Misspellings.
Previous names.
CINs.
Non-existent CINs.
Duplicate names.
Near-identical names.
Partial searches.
Extra spaces.
Different capitalisation.
Empty queries.
Extremely long queries.

Do not just test a few examples and declare success.
4. Verify every fix
Use automated tests and inspect actual search results.
Report:

What failed before.
What changed.
What passes now.
What still fails.
Any trade-offs introduced.

Do not hide failed tests or artificially manipulate the results to make the test suite pass.
5. Constraints

Do not redesign the interface yet.
Do not introduce unnecessary libraries.
Preserve the existing architecture.
Do not modify the original CSV.
Do not remove existing working functionality.
Do not push to GitHub without my permission.
Update PROJECT_STATUS.md after completing this phase.

Definition of done
The search engine should reliably identify the correct company, distinguish near-twins, reject invalid CINs and rank spelling-tolerant matches sensibly.
Once completed, stop and present the test results before proceeding to the visual redesign.

Show less
3 days ago
Dec 23, 11:38 PM

Claude responded: I'll check the name vocabulary first, so the typo thresholds come from your data, then rewrite the scoring and test it against all 600 records.

I’ll check the name vocabulary first, so the typo thresholds come from your data, then rewrite the scoring and test it against all 600 records.

Ran 2 commands,
 1 failed

The old engine is too slow to run the whole suite in one go, so I’ll split the baseline into parallel shards. It still covers every record.

Ran 2 commands

Baseline recorded: no exact-name search on the old engine returned only relevant companies (0 of 600). Now the rewrite.

Ran a command

Everything passes except one real bug: “indr” also pulls in “India” companies. I’ll fix it, and add a check that typo searches don’t drag in unrelated names.

Ran a command
3 days ago
Dec 23, 11:54 PM

You said: Continue

Continue

2 days ago
Dec 24, 9:22 PM

Claude responded: The search accuracy phase is finished: the engine now passes all 23,094 checks across the 600 records, with none failing.
Ran a command

All checks pass. Since I tuned against those tests, I’ll also try harder typo types I didn’t design for, and check the page in a real browser.

Ran 7 commands, shared files

The search accuracy phase is finished: the engine now passes all 23,094 checks across the 600 records, with none failing. Nothing is pushed, so your live site still runs the old search.

Before and after, running the same final tests on both engines:

Check	Old	New
Exact-name search returns no unrelated companies	0/600	600/600
All identically named companies ranked first	582/600	600/600
Non-existent CIN returns nothing	2398/2400	2400/2400
Previous name found, after exact current names	52/90	90/90
No namesake left out of the similar list	405/600	600/600

“Manthan Logistics Private Limited” now returns 7 companies instead of 148, with the five exact matches first.

What changed

“Private”, “Limited” and “LLP” no longer count towards similarity, and normally every other typed word must match.
CIN searches accept only an exact number or a literal part of one.
Each result says why it matched, such as “Exact name”, “Similar spelling” or “Previous name match”.
In index.html I made only small changes for the new messages and similar-company list, with no redesign.

What still fails

These are extra stress tests outside the suite. With two missing letters in one short word, the right company was found 577 of 600 times. With two wrong letters, it was 587 of 600. “Udayan” typed as “Uayn” finds nothing, for example.

Trade-offs

“Private Limited” or “India” alone now returns no results, only a prompt to type more of the name.
A mistyped CIN gets no “close number” suggestion.
I removed the old loose matching of scattered letters, so heavily abbreviated input may find nothing.
The matching thresholds suit this dataset, whose names use only 42 different words. A real company register would need retuning.

How much to trust the tests: I tuned the engine against them, so a clean pass doesn’t prove it handles every search. I also corrected one wrong expectation in my own test (how an empty search is counted). Try some real searches of your own.

In the browser, at desktop and phone widths, the searches and filters I tried worked with no console errors. The visual problems from the audit, including results hidden below the headline on phones, are still there.

To apply: run git apply changes.patch in your repository, add PROJECT_STATUS.md, then run node test.js.

Next, ask me: “Do the design system and main interface phase.”

PROJECT STATUS
Document
·MD
Changes
PATCH
Search
Code
·JS
Test
Code
·JS
Index
Code
·HTML
README
Document
·MD
Download all
2 days ago
Dec 24, 9:32 PM

You said: Proceed with Phase 3: Design System and Main Interface for FileSure.

Proceed with Phase 3: Design System and Main Interface for FileSure.
First, inspect the current repository, PROJECT_STATUS.md, changes.patch, and Git status.
Step 1 — Secure the search improvements

Verify that the search accuracy changes are present or apply changes.patch safely.
Run node test.js.
Confirm all 23,094 checks still pass.
Do not overwrite or discard existing work.
Do not push or deploy.

Step 2 — Audit the current interface
Inspect the actual application at desktop and mobile widths.
Identify problems with:

Visual hierarchy
Search prominence and first-use clarity
Results visibility above the fold
Filter placement and usability
Similar-company presentation
Match-reason labels
Empty, loading and error states
Accessibility and keyboard navigation

Step 3 — Establish a design system
Create a consistent, professional B2B design system appropriate for FileSure.
The product should feel:

Trustworthy and authoritative
Modern and polished
Minimal, not decorative
Efficient for CA firms, lawyers and business owners
Easy to understand for a first-time visitor

Define typography, colours, spacing, borders, radii, buttons, inputs, cards, badges and responsive behaviour.
Step 4 — Redesign the main interface
Prioritise:

A clear header and product identity.
A prominent company search field.
A concise explanation of what users can search.
Search results with company name, CIN, state, status and other useful distinguishing information.
Clear match-reason labels.
Filters for state and company status.
A useful similar-companies experience.
Helpful empty, loading and error states.
A mobile layout where the search results are visible without excessive scrolling.

Fix the existing mobile issue where the headline and filters push results too far down the screen.
Important constraints

Keep the existing HTML/CSS/JavaScript architecture.
Do not introduce a frontend framework.
Do not replace the search engine or weaken its matching logic.
Do not invent company data or features.
Do not add unnecessary dashboards, director profiles or financial features.
Keep the interface focused on the assignment.
Use available design, browser, accessibility and testing tools where genuinely useful. Verify tool availability before claiming usage.

Step 5 — Validate
Test at desktop and mobile widths.
Test search, filters, similar companies, empty results and error handling.
Run the full search test suite again.
Check the browser console and for horizontal overflow.
Update PROJECT_STATUS.md with the design changes, test results, known issues and next steps.
Do not push or deploy without my permission.
At the end, show me screenshots and explain the important design decisions so I can confidently explain them in my assignment video.

Show less
2 days ago
Dec 24, 10:52 PM

Claude responded: I'll first check that the search improvements are intact and the tests still pass, then audit the interface before redesigning it.

I’ll first check that the search improvements are intact and the tests still pass, then audit the interface before redesigning it.

Ran 2 commands, read a file
2 days ago
Dec 24, 10:55 PM

You said: Continue

Continue

24 hours ago
Dec 25, 11:20 PM

Claude responded: The new interface is built, and all 23,094 search checks still pass.
Read 3 files, ran a command

Layout holds at both widths. I’ll remove the box drawn around the dialog title, check CSV drag-and-drop (untested until now), and run the full suite again.

Ran a command, shared files

The new interface is built, and all 23,094 search checks still pass. Nothing is pushed or deployed. The screenshots are desktop-search, mobile and desktop-compare; they show a purple box around the company name in the detail window, which I removed afterwards.

Design decisions for your video

“The search gets out of the way.” The heading explains what you can search on first visit, then collapses once you type. On a 375px phone, three results are now fully visible; before, there were none.
“Rows, not cards.” Name and previous name sit on the left, with CIN, status, state and incorporation date on the right. The eye can compare companies down a column.
“Namesakes are the real risk.” Several companies share the exact same name, so rows say “4 other companies have this name”. Opening one compares them side by side, with yours highlighted.
“Say how sure the match is.” A solid tag means exact, and a dashed amber tag means the search is allowing for a spelling mistake.
“Colour means something.” Purple marks actions and focus. Green, amber and red show company status.
“Built for a narrow screen too.” Filters sit beside results on desktop and behind one button on mobile, with removable chips showing what’s applied.

Also fixed: “Strike Off” companies now show red instead of amber, a failed data load has a “Try again” button, and the example buttons no longer stay on screen during a search.

Tested in Chromium at 1280, 375 and 320px wide: searches, filters, the comparison view, empty results, load failure and retry, CSV drag-and-drop, and arrow, Enter and Escape keys. The final runs showed no console errors or sideways scrolling.

Not tested: a real phone, Safari, Firefox or a screen reader, and I ran no contrast audit. There’s also no suggestions dropdown, since results update as you type, and only the first 50 results are shown. I used the frontend-design guidance and Playwright for browser testing and screenshots.

To apply: run git apply all-changes.patch on your original commit. It includes the search fixes, so don’t apply the earlier patch first. Then add PROJECT_STATUS.md and run node test.js.

Next, ask me: “Do the final testing and deployment check.” Before that, open it on your own phone, and update VIDEO-SCRIPT.md before recording, since it describes the old interface.

Desktop search
Image
·PNG
Mobile
Image
·PNG
Desktop compare
Image
·PNG
Index
Code
·HTML
All changes
PATCH
PROJECT STATUS
Document
·MD
Download all
24 hours ago
Dec 25, 11:22 PM

This is the read-only copy that you shared of your chat.
Open original chat
