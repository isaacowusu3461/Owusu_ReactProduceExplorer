# CW-06 - React Produce Explorer Test Log

Student: Isaac Owusu
Course: CSC 6370 - Web Programming
Assignment: CW-06 JavaScript - React
Date: December 7, 2026

## Phase 1 - Project Setup

| ID | Test Description | Expected Result | Status |
|---|---|---|---|
| T1 | Create React application | Application created successfully | PASS |
| T2 | Install required dependencies | Required course versions installed | PASS |
| T3 | Start development server | Application opens on localhost:3000 | PASS |
| T4 | Verify initial page | All three setup messages displayed | PASS |
| T5 | Run automated tests | All three automated tests pass | PASS |
| T6 | Inspect browser console | No runtime errors | PASS |

### Phase 1 Summary

All six setup checks passed, including three automated tests.
The application uses React 16.14.0 and the required legacy
React Bootstrap dependencies.

## Phase 2 - HelloWorld Component

| ID | Test Description | Expected Result | Status |
|---|---|---|---|
| T7 | Verify HelloWorld text | Hello World! is displayed | PASS |
| T8 | Verify App integration | HelloWorld renders inside App.js | PASS |
| T9 | Run automated tests | All five automated tests pass | PASS |
| T10 | Verify custom styling | Header and component card display correctly | PASS |
| T11 | Test responsive layout | Layout works at 360px width | PASS |
| T12 | Inspect browser console | No runtime errors | PASS |
| T13 | Complete learning hub module | Quick check and module completed | PASS |

### Phase 2 Summary

All seven Phase 2 checks passed. HelloWorld was implemented
as a reusable React class component. Independent rendering
and component reusability were verified through automated
tests. Custom styling and responsive layout were also tested.

## Phase 3 - Counter Component

| ID | Test Description | Expected Result | Status |
|---|---|---|---|
| T14 | Verify initial count | Counter starts at 5 | PASS |
| T15 | Click Increment once | Count increases to 6 | PASS |
| T16 | Click Increment three times | Count increases from 5 to 8 | PASS |
| T17 | Click Increment twenty times | Count increases from 5 to 25 | PASS |
| T18 | Reload application | Count resets to 5 | PASS |
| T19 | Test keyboard interaction | Tab and Enter activate Increment | PASS |
| T20 | Test responsive layout | No horizontal overflow at 360px | PASS |
| T21 | Run automated tests | All 11 automated tests pass | PASS |
| T22 | Inspect browser console | No runtime errors | PASS |
| T23 | Complete learning hub module | Counter module completed | PASS |

### Phase 3 Summary

All ten Phase 3 checks passed. The Counter component uses
functional setState updates to increment the count correctly.
Repeated clicks, independent component state, keyboard
interaction, and responsive styling were verified.

## Phase 4 - List Component

| ID | Test Description | Expected Result | Status |
|---|---|---|---|
| T24 | Verify inventory section | Produce Inventory displays correctly | PASS |
| T25 | Verify produce records | All 12 items are displayed | PASS |
| T26 | Verify produce categories | Six fruits and six vegetables | PASS |
| T27 | Verify item order | Original data order is preserved | PASS |
| T28 | Verify category styling | Fruit and Vegetable styles display correctly | PASS |
| T29 | Test responsive list | Single column at 360px without overflow | PASS |
| T30 | Verify Counter regression | Counter continues working | PASS |
| T31 | Run automated tests | All 19 automated tests pass | PASS |
| T32 | Inspect browser console | No runtime errors or duplicate-key warnings | PASS |
| T33 | Complete learning hub module | List module completed | PASS |

### Phase 4 Summary

All ten Phase 4 checks passed. The List component receives
produce data through props and renders items using map().
Unique produce names are used as stable keys. Empty-list
handling, prop updates, data immutability, original ordering,
and responsive styling were verified.

## Phase 5 - FilteredList Component

| ID | Test Description | Expected Result | Status |
|---|---|---|---|
| T34 | Verify initial inventory | All 12 items displayed with All selected | PASS |
| T35 | Select Fruit | Exactly six fruits displayed | PASS |
| T36 | Select Vegetables | Exactly six vegetables displayed | PASS |
| T37 | Select All | All 12 items restored | PASS |
| T38 | Search for app | Apple and Pineapple displayed | PASS |
| T39 | Test case-insensitive search | Uppercase and mixed-case searches work | PASS |
| T40 | Test surrounding whitespace | Extra spaces are ignored | PASS |
| T41 | Search app with Fruit | Apple and Pineapple displayed | PASS |
| T42 | Search app with Vegetables | No results displayed | PASS |
| T43 | Search car with Vegetables | Carrot displayed | PASS |
| T44 | Change selected category | Search input is preserved | PASS |
| T45 | Clear search input | Selected category is preserved | PASS |
| T46 | Test invalid searches and punctuation | Empty results handled correctly | PASS |
| T47 | Verify results count | Count updates with matching items | PASS |
| T48 | Test keyboard accessibility | Search and dropdown are keyboard accessible | PASS |
| T49 | Test responsive filtering | No horizontal overflow at 360px | PASS |
| T50 | Run automated tests | All 34 automated tests pass | PASS |
| T51 | Inspect browser console | No runtime errors | PASS |
| T52 | Complete learning hub module | FilteredList module completed | PASS |

### Phase 5 Summary

All 19 Phase 5 checks passed. FilteredList uses React state
to manage the search input and selected produce category.
The search is case-insensitive and uses literal substring
matching. Both search and category conditions must match
before an item is displayed.

The All option bypasses category filtering without removing
the search condition. The original produce array remains
unchanged, and matching records are passed to List through
props.

### Issues Encountered and Resolved

During integration testing, test code was accidentally placed
inside App.js. The application component was restored and
the automated tests were moved to App.test.js.

An outdated inventory summary assertion was also corrected
to match the new FilteredList results count.

All 34 automated tests passed after these corrections.

### Known Dependency Warnings

The required legacy React Bootstrap library produces
deprecation warnings for older React lifecycle methods.

These warnings originate from the third-party dependency
and do not prevent the application from functioning.
The required dependency version was retained to comply
with the assignment instructions.

## Overall Progress

- Phase 1: Project Setup - Completed
- Phase 2: HelloWorld - Completed
- Phase 3: Counter - Completed
- Phase 4: List - Completed
- Phase 5: FilteredList - Completed
- Phase 6: Integration and Custom Styling - Pending
- Phase 7: Final Testing - Pending
- Phase 8: Learning Hub Challenges - Pending
- Phase 9: Reflections - Pending
- Phase 10: GitHub Pages Deployment - Pending
- Phase 11: Final Submission - Pending

## Current Test Summary

- Total verification checks passed: 52
- Automated tests passed: 34
- Automated tests failed: 0
- Required component files implemented: 5 of 5