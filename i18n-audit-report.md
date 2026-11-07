# Saheli 11.9 — Multilingual System Audit Report

Generated: 2026-11-07T10:45:01.926Z

### Summary

- **Application-Supported UI Languages**: English (`en`), Hindi (`hi`), Marathi (`mr`) (3 total)
- **Master Dictionary Keys**: 2162 keys
- **Core UI Key Parity**: 100.0% across all 3 supported languages
- **Medical Educational Content Units Audited**: 135 units across 5 content modules
- **Extended Indic Language Schemas**: 13 languages tracked in medical content schemas

> [!IMPORTANT]
> **Audit Methodology & Human Translation Caveat**:
> This automated audit validates dictionary key parity, cross-locale string duplication, and script purity (character range validation). While automated checks confirm structural completeness and identify fallback copies or script contamination, **they cannot certify human translation quality, medical nuance, or clinical precision**. Content flagged as duplicate or contaminated requires review by certified native-language clinical translators.

### 1. Application-Supported UI Languages (Core Dictionaries)

The primary application interface supports 3 verified languages configured in `src/i18n/languages.js` and dynamically loaded via `src/i18n/index.js`:

| Code | Language | Native Name | Script     | Direction | Total Keys | Parity % | Contaminated |   Status    |
| :--: | :------- | :---------- | :--------- | :-------: | :--------: | :------: | :----------: | :---------: |
| `en` | English  | English     | Latin      |    LTR    |    2162    |  100.0%  |      0       | ✅ Verified |
| `hi` | Hindi    | हिन्दी      | Devanagari |    LTR    |    2162    |  100.0%  |      0       | ✅ Verified |
| `mr` | Marathi  | मराठी       | Devanagari |    LTR    |    2162    |  100.0%  |      0       | ✅ Verified |

### 2. Medical Content Module Audit (Dynamically Computed)

Medical educational content objects define multilingual properties directly within content files. The table below details the dynamically audited coverage and integrity for each module:

| Module              | Source File                     | Total Units | Present Keys (13 langs) | Genuine Translations |   Copied / Fallback   | Script Contamination |     Audit Status     |
| :------------------ | :------------------------------ | :---------: | :---------------------: | :------------------: | :-------------------: | :------------------: | :------------------: |
| Clinical Lessons    | `src/content/lessons.js`        |     51      |          100%           |       51 / 51        |           0           |          0           | ✅ Verified Complete |
| PCOS Guide          | `src/content/conditions.js`     |      8      |          100%           |        8 / 8         |           0           |          0           | ✅ Verified Complete |
| First Period Guide  | `src/content/firstPeriod.js`    |      6      |          100%           |        6 / 6         |           0           |          0           | ✅ Verified Complete |
| Pregnancy Stages    | `src/content/pregnancyWeeks.js` |      6      |          100%           |        6 / 6         |           0           |          0           | ✅ Verified Complete |
| Medical FAQ Library | `src/content/faq.js`            |     64      |          100%           |       32 / 64        | 32 units (352 fields) |         320          |  ⚠️ Review Required  |

### 3. Medical Content Language Coverage Matrix

The table below evaluates translation authenticity across all **135** medical content units for each of the 13 schema languages. It separates **syntactic key presence** from **genuine native-language content**:

| Code | Language  | Script                  | UI Active | Present Keys | Genuine Translations | Identical to Hindi | Script Contamination | Genuine Coverage |        Status         |
| :--: | :-------- | :---------------------- | :-------: | :----------: | :------------------: | :----------------: | :------------------: | :--------------: | :-------------------: |
| `en` | English   | Latin                   |    Yes    |   135/135    |       135/135        |         0          |          0           |      100.0%      |      ✅ Verified      |
| `hi` | Hindi     | Devanagari              |    Yes    |   135/135    |       135/135        |         0          |          0           |      100.0%      |      ✅ Verified      |
| `mr` | Marathi   | Devanagari              |    Yes    |   135/135    |       103/135        |         34         |          0           |      76.3%       |  ⚠️ Review Required   |
| `bn` | Bengali   | Bengali                 |    No     |   135/135    |       103/135        |         32         |          32          |      76.3%       | ⚠️ Partial (Extended) |
| `te` | Telugu    | Telugu                  |    No     |   135/135    |       103/135        |         32         |          32          |      76.3%       | ⚠️ Partial (Extended) |
| `kn` | Kannada   | Kannada                 |    No     |   135/135    |       103/135        |         32         |          32          |      76.3%       | ⚠️ Partial (Extended) |
| `ta` | Tamil     | Tamil                   |    No     |   135/135    |       103/135        |         32         |          32          |      76.3%       | ⚠️ Partial (Extended) |
| `gu` | Gujarati  | Gujarati                |    No     |   135/135    |       103/135        |         32         |          32          |      76.3%       | ⚠️ Partial (Extended) |
| `pa` | Punjabi   | Gurmukhi                |    No     |   135/135    |       103/135        |         32         |          32          |      76.3%       | ⚠️ Partial (Extended) |
| `ml` | Malayalam | Malayalam               |    No     |   135/135    |       103/135        |         32         |          32          |      76.3%       | ⚠️ Partial (Extended) |
| `or` | Odia      | Odia                    |    No     |   135/135    |       103/135        |         32         |          32          |      76.3%       | ⚠️ Partial (Extended) |
| `as` | Assamese  | Bengali                 |    No     |   135/135    |       103/135        |         32         |          32          |      76.3%       | ⚠️ Partial (Extended) |
| `ur` | Urdu      | Nastaliq / Perso-Arabic |    No     |   135/135    |       103/135        |         32         |          32          |      76.3%       | ⚠️ Partial (Extended) |

### 4. Detailed Audit Findings & Contamination Analysis

#### A. Medical FAQ Library (`src/content/faq.js`)

- **Questions (`q`)**: All 32 questions are independently translated into native scripts across all 13 languages (100% genuine coverage).
- **Answers (`a`)**: 32/32 answers in **Marathi (`mr`)** and all 10 non-UI Indic languages (`bn`, `te`, `kn`, `ta`, `gu`, `pa`, `ml`, `or`, `as`, `ur`) are **verbatim copies of the Hindi (`hi`) answer**.
- **Impact on Active UI**: When a user selects Marathi (`mr`), FAQ questions appear in Marathi, but expanding an item displays the answer in Hindi. This causes an incomplete Marathi experience for FAQ reading.
- **Impact on Extended Languages**: 10 non-Devanagari languages (e.g. Tamil, Telugu, Bengali, Urdu) contain Devanagari Hindi text inside their respective answer fields.
- **Action**: Per safety instructions, translations have not been automatically altered. The 32 answers are logged for professional medical translation in Marathi.

#### B. Clinical Lessons, PCOS, First Period & Pregnancy Stages

- **Lessons (`src/content/lessons.js`)**: 12 lessons (12 titles, 39 paragraphs). All 39 clinical paragraphs are verified authentic across all 13 languages.
- **PCOS Guide (`src/content/conditions.js`)**: 7 paragraphs verified authentic across all 13 languages. Note: Lesson 3 and PCOS guide titles share "पीसीओएस / पीसीओडी" between Hindi and Marathi, which is standard Devanagari transliteration of medical acronyms.
- **First Period Guide (`src/content/firstPeriod.js`)**: 5 educational paragraphs verified authentic across all 13 languages.
- **Pregnancy Stages (`src/content/pregnancyWeeks.js`)**: 6 developmental milestones verified authentic across all 13 languages.

### 5. Recommended Action Plan

1. **Priority 1 (Active Marathi UI)**: Commission clinical translations for the 32 FAQ answers in `src/content/faq.js` to raise Marathi medical coverage from 76.3% to 100.0%.
2. **Priority 2 (Extended Indic Expansion)**: Prior to enabling any of the 10 extended languages in `src/i18n/languages.js`, complete the 32 FAQ answer translations and build the corresponding UI dictionary modules.
3. **Priority 3 (Automated Quality Gate)**: Retain dynamic script and duplication audits in CI to prevent un-translated strings from silently reaching production.
