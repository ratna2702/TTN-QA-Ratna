# Functional Test Cases

Manual and UI test cases for [Practice Software Testing](https://practicesoftwaretesting.com).

## Test Case Files

| File | Type | Count | Description |
|------|------|-------|-------------|
| [FunctionalTestCase.csv](./FunctionalTestCase.csv) | Manual + UI | 14 | Combined CSV export of all functional test cases |
| [manual-test-cases.md](./manual-test-cases.md) | Manual | 7 | End-to-end and exploratory scenarios executed by a tester |
| [ui-test-cases.md](./ui-test-cases.md) | UI | 7 | Browser-based UI test cases for automation or manual UI verification |

## Application Under Test

| Layer | URL |
|-------|-----|
| UI | https://practicesoftwaretesting.com |
| API | https://api.practicesoftwaretesting.com |

## Test Case Columns

| Column | Description |
|--------|-------------|
| ID | Unique test case identifier |
| Title | Short description of the test |
| Precondition | Required state before execution |
| Steps | Actions to perform |
| Expected Result | Pass criteria |
| Priority | High / Medium / Low |
| Type | Manual / UI |

## Naming Convention

`TC-<module>-<number>-<short-description>.md` (for individual case files if expanded later)

Example: `TC-LOGIN-001-valid-credentials.md`
