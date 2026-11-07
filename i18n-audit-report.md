# Saheli 11.9 — Multilingual System Audit Report

Generated: 2026-11-07T10:50:23.554Z

### Summary

- **Application-Supported UI Languages**: English (`en`), Hindi (`hi`), Marathi (`mr`) (3 total)
- **Master Dictionary Keys**: 2162 keys
- **Core UI Key Parity**: 100.0% across all 3 supported languages
- **Medical Educational Content Units Audited**: 135 content units (1755 individual localized fields across 13 language schemas)
- **Extended Indic Language Schemas**: 13 languages tracked in medical content schemas

> [!IMPORTANT]
> **Audit Methodology & Quality Distinction (Syntactic Completeness vs. Linguistic Correctness)**:
> This automated audit validates dictionary key parity, cross-locale string duplication, and script purity (character range validation). While automated checks confirm structural completeness and detect fallback copies or script mismatches, **they cannot certify human translation quality, medical nuance, or clinical precision**. Content marked as "Passes automated heuristics" indicates non-empty, distinct text rendered in the expected script. Content flagged as duplicate or contaminated requires review by certified native-language clinical translators.

### 1. Application-Supported UI Languages (Core Dictionaries)

The primary application interface supports 3 verified languages configured in `src/i18n/languages.js` and dynamically loaded via `src/i18n/index.js`:

| Code | Language | Native Name | Script     | Direction | Total Keys | Parity % | Contaminated |   Status    |
| :--: | :------- | :---------- | :--------- | :-------: | :--------: | :------: | :----------: | :---------: |
| `en` | English  | English     | Latin      |    LTR    |    2162    |  100.0%  |      0       | ✅ Verified |
| `hi` | Hindi    | हिन्दी      | Devanagari |    LTR    |    2162    |  100.0%  |      0       | ✅ Verified |
| `mr` | Marathi  | मराठी       | Devanagari |    LTR    |    2162    |  100.0%  |      0       | ✅ Verified |

### 2. Medical Content Module Audit (Dynamically Computed)

Medical educational content objects define multilingual properties directly within content files. The table below distinguishes **content units** (individual articles, paragraphs, questions or answers) from **individual localized fields** (language-specific values across the 13 schema locales):

| Module              | Source File                     | Content Units | Total Fields (13 locales) | Key Presence | Passes Automated Heuristics | Exact Match with Hindi | Suspected Script Contamination |          Audit Status          |
| :------------------ | :------------------------------ | :-----------: | :-----------------------: | :----------: | :-------------------------: | :--------------------: | :----------------------------: | :----------------------------: |
| Clinical Lessons    | `src/content/lessons.js`        |      51       |            663            |     100%     |           51 / 51           |           0            |               0                | ✅ Passes Automated Heuristics |
| PCOS Guide          | `src/content/conditions.js`     |       8       |            104            |     100%     |            8 / 8            |           0            |               0                | ✅ Passes Automated Heuristics |
| First Period Guide  | `src/content/firstPeriod.js`    |       6       |            78             |     100%     |            6 / 6            |           0            |               0                | ✅ Passes Automated Heuristics |
| Pregnancy Stages    | `src/content/pregnancyWeeks.js` |       6       |            78             |     100%     |            6 / 6            |           0            |               0                | ✅ Passes Automated Heuristics |
| Medical FAQ Library | `src/content/faq.js`            |      64       |            832            |     100%     |           32 / 64           | 32 units (352 fields)  |     32 units (320 fields)      |    ⚠️ Requires Human Review    |

### 3. Medical Content Language Coverage Matrix

The table below evaluates coverage across all **135** medical content units for each of the 13 schema languages. All metrics represent **mutually exclusive, reconciled categories**:

- **Passes Automated Heuristics** = Distinct in expected script + legitimate shared acronyms.
- **Total Units (135)** = Passes Automated Heuristics + Requires Human Translation Review (Reconciles 100%).

| Code | Language  | Script                  | UI Active | Present Keys | Distinct (Expected Script) | Shared Acronyms | Passes Heuristics | Exact Hindi Copies (Review Req.) | Script Contamination | Heuristics Pass % |        Status         |
| :--: | :-------- | :---------------------- | :-------: | :----------: | :------------------------: | :-------------: | :---------------: | :------------------------------: | :------------------: | :---------------: | :-------------------: |
| `en` | English   | Latin                   |    Yes    |   135/135    |            135             |        0        |      135/135      |                0                 |          0           |      100.0%       | ✅ Passes Heuristics  |
| `hi` | Hindi     | Devanagari              |    Yes    |   135/135    |            135             |        0        |      135/135      |                0                 |          0           |      100.0%       | ✅ Passes Heuristics  |
| `mr` | Marathi   | Devanagari              |    Yes    |   135/135    |            101             |        2        |      103/135      |                32                |          0           |       76.3%       |  ⚠️ Requires Review   |
| `bn` | Bengali   | Bengali                 |    No     |   135/135    |            103             |        0        |      103/135      |                32                |          32          |       76.3%       | ⚠️ Partial (Extended) |
| `te` | Telugu    | Telugu                  |    No     |   135/135    |            103             |        0        |      103/135      |                32                |          32          |       76.3%       | ⚠️ Partial (Extended) |
| `kn` | Kannada   | Kannada                 |    No     |   135/135    |            103             |        0        |      103/135      |                32                |          32          |       76.3%       | ⚠️ Partial (Extended) |
| `ta` | Tamil     | Tamil                   |    No     |   135/135    |            103             |        0        |      103/135      |                32                |          32          |       76.3%       | ⚠️ Partial (Extended) |
| `gu` | Gujarati  | Gujarati                |    No     |   135/135    |            103             |        0        |      103/135      |                32                |          32          |       76.3%       | ⚠️ Partial (Extended) |
| `pa` | Punjabi   | Gurmukhi                |    No     |   135/135    |            103             |        0        |      103/135      |                32                |          32          |       76.3%       | ⚠️ Partial (Extended) |
| `ml` | Malayalam | Malayalam               |    No     |   135/135    |            103             |        0        |      103/135      |                32                |          32          |       76.3%       | ⚠️ Partial (Extended) |
| `or` | Odia      | Odia                    |    No     |   135/135    |            103             |        0        |      103/135      |                32                |          32          |       76.3%       | ⚠️ Partial (Extended) |
| `as` | Assamese  | Bengali                 |    No     |   135/135    |            103             |        0        |      103/135      |                32                |          32          |       76.3%       | ⚠️ Partial (Extended) |
| `ur` | Urdu      | Nastaliq / Perso-Arabic |    No     |   135/135    |            103             |        0        |      103/135      |                32                |          32          |       76.3%       | ⚠️ Partial (Extended) |

### 4. Reconciliation of Marathi Metrics (103 + 32 = 135)

An earlier draft of this report noted 34 matches between Marathi and Hindi alongside 103 verified translations, creating an apparent sum of 137 against 135 units. The exact reconciliation is as follows:

- **Total Marathi content units**: 135
- **Distinct Marathi text in expected script (Devanagari)**: 101 units
- **Legitimate shared Devanagari medical acronym**: 2 units (see below)
- **Subtotal passing automated heuristics**: 101 + 2 = **103 units** (76.3%)
- **Exact duplicate Hindi copies requiring human review**: **32 units** (23.7%)
- **Exact reconciliation**: **103 + 32 = 135 units (100.0%)**

When evaluating raw string equality (`obj.mr === obj.hi`), exactly **34 units** match. These 34 matches fall into two distinct, non-overlapping clinical categories:

1. **Legitimate Shared Acronyms (2 units — False Positives for Contamination)**:
   - `Clinical Lessons` (`pcos:title`, field: `title`): `"पीसीओएस / पीसीओडी"`
   - `PCOS Guide` (`pcos:title`, field: `title`): `"पीसीओएस / पीसीओडी"`
   - _Analysis_: In both Hindi and Marathi, the Devanagari script is used. The English medical acronym "PCOS / PCOD" is phonetically transliterated into Devanagari identically. This is standard clinical Devanagari orthography, not un-translated text.

2. **Exact Duplicate Hindi Copies (32 units — Requires Human Translation Review)**:
   - All 32 answers (`a`) in `src/content/faq.js`.
   - _Analysis_: These are multi-sentence paragraphs composed entirely in Hindi grammar (e.g. using Hindi auxiliary verbs "होता है", "सकते हैं", "सकती हैं"). In Marathi, users viewing FAQ answers currently read Hindi text. These 32 units require professional Marathi clinical translation.

### 5. Detailed Audit Findings & Contamination Analysis

#### A. Medical FAQ Library (`src/content/faq.js`)

- **Questions (`q`)**: All 32 questions are independently translated into native scripts across all 13 languages (100% distinct text in expected script).
- **Answers (`a`)**: 32/32 answers in **Marathi (`mr`)** and all 10 non-UI Indic languages (`bn`, `te`, `kn`, `ta`, `gu`, `pa`, `ml`, `or`, `as`, `ur`) are **exact matches with Hindi (`hi`)**.
- **Content Units vs. Translation Fields**: This represents **32 content units** affected, corresponding to **352 individual copied translation fields** (32 units × 11 non-Hindi locales).
- **Suspected Script Contamination**: For the 10 non-Devanagari languages, this causes **320 individual fields** containing Devanagari script inside non-Devanagari locales (e.g. Tamil, Telugu, Bengali, Urdu).
- **Impact on Active UI**: When a user selects Marathi (`mr`), FAQ questions appear in Marathi, but expanding an item displays the answer in Hindi.
- **Action**: Per safety instructions, translations have not been automatically altered. The 32 answers are logged for professional medical translation in Marathi.

#### B. Clinical Lessons, PCOS, First Period & Pregnancy Stages

- **Lessons (`src/content/lessons.js`)**: 12 lessons (12 titles, 39 paragraphs). All 39 clinical paragraphs pass automated heuristics across all 13 languages.
- **PCOS Guide (`src/content/conditions.js`)**: 7 paragraphs pass automated heuristics across all 13 languages.
- **First Period Guide (`src/content/firstPeriod.js`)**: 5 educational paragraphs pass automated heuristics across all 13 languages.
- **Pregnancy Stages (`src/content/pregnancyWeeks.js`)**: 6 developmental milestones pass automated heuristics across all 13 languages.

### 6. Recommended Action Plan

1. **Priority 1 (Active Marathi UI)**: Commission clinical translations for the 32 FAQ answers in `src/content/faq.js` to raise Marathi medical coverage from 76.3% to 100.0%.
2. **Priority 2 (Extended Indic Expansion)**: Prior to enabling any of the 10 extended languages in `src/i18n/languages.js`, complete the 32 FAQ answer translations and build the corresponding UI dictionary modules.
3. **Priority 3 (Automated Quality Gate)**: Retain dynamic script and duplication audits in CI to prevent un-translated strings from silently reaching production.
