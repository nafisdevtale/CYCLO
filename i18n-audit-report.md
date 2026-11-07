# Saheli 11.9 — Multilingual System Audit Report

Generated: 2026-11-07T10:23:29.946Z

### Summary

- **Supported Languages**: English (`en`), Hindi (`hi`), Marathi (`mr`) (3 total)
- **Master Dictionary Keys**: 2162 keys
- **Key Parity Across Supported Languages**: 100.0%

### Language Matrix

| Code | Language | Native Name | Script  | Direction | Total Keys | Parity % | Contaminated |   Status    |
| :--: | :------- | :---------- | :------ | :-------: | :--------: | :------: | :----------: | :---------: |
| `en` | English  | English     | Latin   |    LTR    |    2162    |  100.0%  |      0       | ✅ Verified |
| `hi` | Hindi    | हिन्दी      | Hindi   |    LTR    |    2162    |  100.0%  |      0       | ✅ Verified |
| `mr` | Marathi  | मराठी       | Marathi |    LTR    |    2162    |  100.0%  |      0       | ✅ Verified |

### Medical Content Coverage

- **Clinical Lessons (`src/content/lessons.js`)**: 12 lessons localized across all 13 languages
- **PCOS Guide (`src/content/conditions.js`)**: 5 paragraphs localized across all 13 languages
- **First Period Guide (`src/content/firstPeriod.js`)**: 5 paragraphs localized across all 13 languages
- **Pregnancy Stages (`src/content/pregnancyWeeks.js`)**: 6 developmental milestones localized across all 13 languages
- **Medical FAQ Library (`src/content/faq.js`)**: 32 FAQs with questions, answers, and emergency keywords in all 13 languages
