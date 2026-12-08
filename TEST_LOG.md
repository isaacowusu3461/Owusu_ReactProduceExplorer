# CW-06 - React Produce Explorer Test Log

Student: Isaac Owusu
Course: CSC 6370 - Web Programming
Assignment: CW-06 JavaScript - React
Date: December 7, 2026

## Project Links

GitHub Repository:
https://github.com/isaacowusu3461/Owusu_ReactProduceExplorer

Live Application:
https://isaacowusu3461.github.io/Owusu_ReactProduceExplorer/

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
matching after removing surrounding whitespace.

Both search and category conditions must match before an
item is displayed.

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
deprecation warnings for older React lifecycle methods:

- componentWillMount
- componentWillReceiveProps
- componentWillUpdate

These warnings originate from the third-party dependency
and do not prevent the application from functioning.
The required dependency version was retained to comply
with the assignment instructions.

## Phase 6 - App Integration and Custom Styling

| ID | Test Description | Expected Result | Status |
|---|---|---|---|
| T53 | Verify component integration | All required components render together | PASS |
| T54 | Verify component hierarchy | App passes data to FilteredList, which renders List | PASS |
| T55 | Verify custom styling | Colors, typography, spacing and cards display correctly | PASS |
| T56 | Test desktop layout | Layout displays correctly at 1440px | PASS |
| T57 | Test tablet layout | Layout displays correctly at 768px | PASS |
| T58 | Test mobile layout | Layout displays correctly at 360px | PASS |
| T59 | Verify independent interactions | Counter and filtering operate independently | PASS |
| T60 | Generate production build | Production build completes successfully | PASS |
| T61 | Complete learning hub module | App module completed | PASS |

### Phase 6 Summary

All nine Phase 6 checks passed. The application successfully
integrates HelloWorld, Counter, FilteredList, and List using
the required parent-child component hierarchy.

Custom CSS provides a consistent green color scheme,
responsive component cards, readable typography, category
labels, and visible keyboard focus indicators.

The application was tested at desktop, tablet, and mobile
screen widths. Counter and filtering interactions operate
independently without interfering with each other.

The production build completed successfully, and all five
learning hub component modules were completed.

## Phase 7 - Final Testing

| ID | Test Description | Expected Result | Status |
|---|---|---|---|
| T62 | Verify dependency versions | All required dependency versions are correct | PASS |
| T63 | Run final regression tests | All 34 automated tests pass | PASS |
| T64 | Generate final production build | Production build completes successfully | PASS |
| T65 | Verify production application | All required components load correctly | PASS |
| T66 | Test production interactions | Counter and combined filtering work correctly | PASS |
| T67 | Reload production application | Initial application state is restored | PASS |
| T68 | Inspect production browser console | No runtime errors | PASS |
| T69 | Verify Git repository | Commit history, working tree and remote are correct | PASS |

### Phase 7 Summary

All eight final testing checks passed. The required
dependency versions were verified, and all 34 automated
regression tests passed successfully.

The production build was generated and served locally
using the serve package on port 3001.

HelloWorld, Counter, List, and FilteredList worked correctly
in the production environment.

Counter interactions, case-insensitive search, category
filtering, combined filtering, empty results, and state
reset after reloading were verified.

The Git repository and commit history were also verified.
No unresolved functional issues were identified.

## Phase 8 - Learning Hub Challenges

| ID | Test Description | Expected Result | Status |
|---|---|---|---|
| T70 | Complete JSX Fixer | All JSX syntax errors corrected | PASS |
| T71 | Complete State Predictor | Correct counter value predicted | PASS |
| T72 | Complete Props Detective | Correct prop identified | PASS |
| T73 | Complete Filter Logic | Correct logical operator selected | PASS |
| T74 | Complete Component Hierarchy | Correct component hierarchy identified | PASS |
| T75 | Verify learning hub progress | All five modules and five challenges completed | PASS |

### Phase 8 Summary

All six Phase 8 checks passed. All five learning hub
challenges were completed successfully.

The JSX Fixer challenge reinforced the correct use of
className, self-closing elements, and JSX comments.

The State Predictor challenge demonstrated how state
changes affect the rendered counter value.

The Props Detective challenge reinforced how data is
passed from parent components to child components.

The Filter Logic challenge demonstrated the importance
of using the logical AND operator when both filtering
conditions must be satisfied.

The Component Hierarchy challenge reinforced the
relationship between App, HelloWorld, Counter,
FilteredList, and List.

All five component modules and all five interactive
challenges have now been completed.

## Phase 9 - Required Reflections

| ID | Test Description | Expected Result | Status |
|---|---|---|---|
| T76 | Complete component design reflection | Component design and reusability explained | PASS |
| T77 | Complete state and props reflection | State, props and setState explained | PASS |
| T78 | Complete scalability reflection | Large application organization explained | PASS |
| T79 | Complete DOM manipulation reflection | Traditional JavaScript and React compared | PASS |
| T80 | Complete accessibility reflection | Accessibility and user experience discussed | PASS |
| T81 | Download reflection responses | All five reflection responses downloaded | PASS |

### Phase 9 Summary

All six Phase 9 checks passed. All five required reflection
responses were completed and downloaded successfully.

The reflections explain component reusability, state
management, props, application scalability, React
reconciliation, accessibility, and user experience.

Examples from the React Produce Explorer application
were used to demonstrate how these concepts were applied
during development.

The reflections also identify possible future improvements,
including a Clear Filters button and accessible announcements
for changes to the inventory results count.

The downloaded reflection responses are ready for final
assignment submission.

## Phase 10 - GitHub Pages Deployment

| ID | Test Description | Expected Result | Status |
|---|---|---|---|
| T82 | Install gh-pages | Package installed successfully | PASS |
| T83 | Configure deployment scripts | Homepage and deployment scripts configured | PASS |
| T84 | Deploy production build | Production build published successfully | PASS |
| T85 | Open public website | Website loads correctly | PASS |
| T86 | Verify deployed styling | CSS and assets load correctly | PASS |
| T87 | Test deployed Counter | Three clicks increase the count from 5 to 8 | PASS |
| T88 | Test deployed search | APP displays Apple and Pineapple | PASS |
| T89 | Test deployed combined filtering | APP with Vegetables displays no results | PASS |
| T90 | Restore complete inventory | Clearing search and selecting All restores 12 items | PASS |
| T91 | Reload and inspect console | Initial state restored without runtime errors | PASS |

### Phase 10 Summary

All ten deployment checks passed. The application was
successfully deployed to GitHub Pages using the gh-pages
package.

The production build is published from the gh-pages
branch using the root directory.

The live application displays all required components,
custom styling, and interactive functionality correctly.

Counter interactions, case-insensitive searching, combined
filtering, empty results, inventory restoration, and state
reset after reloading were verified on the deployed website.

### Deployment Issue Encountered and Resolved

Problem:

The initial GitHub Pages deployment displayed a blank page
even though GitHub reported that the website was live.

Root Cause:

The homepage property was missing from package.json.
Running npm pkg get homepage returned an empty object.

The generated build/index.html file referenced JavaScript
and CSS assets using root-relative paths such as:

/static/js/main.f12c13ce.js

GitHub Pages hosts this application inside the repository
subdirectory rather than at the root of the domain.
Therefore, the generated asset paths were incorrect.

Solution:

The homepage property was configured using the following URL:

https://isaacowusu3461.github.io/Owusu_ReactProduceExplorer/

The deployment scripts were verified, the old production
build was removed, and the application was rebuilt and
redeployed using npm run deploy.

The corrected build uses asset paths beginning with:

/Owusu_ReactProduceExplorer/static/

Result:

The live website displayed correctly after redeployment.
All ten deployment checks passed.

No React component changes were required to resolve
the deployment issue.

### Deployment Configuration

| Setting | Value |
|---|---|
| Hosting platform | GitHub Pages |
| Deployment package | gh-pages |
| Source branch | gh-pages |
| Publishing directory | / (root) |
| HTTPS | Enabled |
| Deployment status | Successful |

Live URL:
https://isaacowusu3461.github.io/Owusu_ReactProduceExplorer/

## Learning Hub Completion Summary

### Component Modules

| Module | Status |
|---|---|
| HelloWorld - JSX Basics | Completed |
| Counter - State and Events | Completed |
| List - Props and Rendering | Completed |
| FilteredList - Combined Filtering | Completed |
| App - Component Integration | Completed |

### Interactive Challenges

| Challenge | Answer or Concept | Status |
|---|---|---|
| JSX Fixer | className, self-closing tags and JSX comments | Completed |
| State Predictor | Counter value of 8 | Completed |
| Props Detective | items | Completed |
| Filter Logic | Logical AND operator | Completed |
| Component Hierarchy | App with three direct children and nested List | Completed |

### Required Reflections

| Reflection | Status |
|---|---|
| Component Design and Reusability | Completed |
| State and Props | Completed |
| Application Scalability | Completed |
| Traditional DOM Manipulation vs. React | Completed |
| Accessibility and User Experience | Completed |

- Component modules completed: 5 of 5
- Interactive challenges completed: 5 of 5
- Required reflections completed: 5 of 5
- Reflection responses downloaded: Yes

## Automated Test Summary

| Test Category | Tests Passed | Tests Failed |
|---|---|---|
| HelloWorld and application | 5 | 0 |
| Counter | 6 | 0 |
| List | 8 | 0 |
| FilteredList | 15 | 0 |
| Total | 34 | 0 |

## Verification Summary by Phase

| Phase | Checks Passed | Status |
|---|---|---|
| Phase 1 - Project Setup | 6 | Completed |
| Phase 2 - HelloWorld | 7 | Completed |
| Phase 3 - Counter | 10 | Completed |
| Phase 4 - List | 10 | Completed |
| Phase 5 - FilteredList | 19 | Completed |
| Phase 6 - Integration and Styling | 9 | Completed |
| Phase 7 - Final Testing | 8 | Completed |
| Phase 8 - Learning Hub Challenges | 6 | Completed |
| Phase 9 - Required Reflections | 6 | Completed |
| Phase 10 - GitHub Pages Deployment | 10 | Completed |
| Total | 91 | Passed |

The verification checks include manual testing, automated
test suite execution, build verification, repository checks,
learning hub module completion, interactive challenges,
reflection completion, and deployment verification.

## Required Dependency Versions

| Dependency | Version |
|---|---|
| React | 16.14.0 |
| React DOM | 16.14.0 |
| React Bootstrap | 0.32.4 |
| Bootstrap | 3.4.1 |
| React Testing Library | 12.1.5 |
| React Scripts | 5.0.1 |

The gh-pages package was also installed as a development
dependency to support GitHub Pages deployment.

## Component Implementation Summary

| File | Responsibility | Status |
|---|---|---|
| HelloWorld.jsx | Displays a reusable JSX heading | Completed |
| Counter.jsx | Manages counter state and click events | Completed |
| List.jsx | Renders produce items received through props | Completed |
| FilteredList.jsx | Manages search and category filtering | Completed |
| App.js | Integrates components and provides produce data | Completed |
| App.css | Provides custom and responsive styling | Completed |
| App.test.js | Contains 34 automated tests | Completed |
| index.js | Initializes the React application | Completed |
| package.json | Manages dependencies and deployment configuration | Completed |

## Overall Progress

- Phase 1: Project Setup - Completed
- Phase 2: HelloWorld - Completed
- Phase 3: Counter - Completed
- Phase 4: List - Completed
- Phase 5: FilteredList - Completed
- Phase 6: Integration and Custom Styling - Completed
- Phase 7: Final Testing - Completed
- Phase 8: Learning Hub Challenges - Completed
- Phase 9: Reflections - Completed
- Phase 10: GitHub Pages Deployment - Completed
- Phase 11: Final Submission - Pending

## Current Test Summary

- Total verification checks passed: 91
- Automated test suites passed: 1
- Automated tests passed: 34
- Automated tests failed: 0
- Automated test success rate: 100%
- Required component files implemented: 5 of 5
- Learning hub modules completed: 5 of 5
- Learning hub challenges completed: 5 of 5
- Required reflections completed: 5 of 5
- Reflection responses downloaded: Yes
- Desktop responsive testing: Passed
- Tablet responsive testing: Passed
- Mobile responsive testing: Passed
- Keyboard accessibility testing: Passed
- Production build: Successful
- Production environment testing: Passed
- GitHub Pages deployment: Successful
- Live website verification: Passed
- Deployment checks passed: 10 of 10
- Known functional issues: None identified
- Known dependency warnings: Legacy React Bootstrap lifecycle warnings

