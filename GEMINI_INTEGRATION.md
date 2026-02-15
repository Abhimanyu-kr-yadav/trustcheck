# Gemini 3 Integration in TrustCheck.ai

## How We're Using Gemini 3

At the heart of TrustCheck lies **Gemini 3 Flash Preview**, which we've woven into every critical verification workflow. Here's how:

**Document Understanding**: When a user uploads a payslip or educational certificate, we don't just OCR it—we send the raw PDF/image to Gemini 3 with carefully crafted prompts. The model extracts employee names, salary figures, employment dates, and company details with remarkable accuracy, even from poorly scanned or handwritten documents. This multimodal capability eliminates hours of manual data entry.

**Fraud Detection**: We leverage Gemini 3's reasoning abilities to analyze PDF metadata—creation timestamps, editing software, modification history—and flag inconsistencies. For instance, if a 2020 graduation certificate was created in 2025, Gemini reasons about this discrepancy and generates human-readable fraud alerts.

**Conversational Voice Agent**: Integrated with Twilio, Gemini 3 powers real-time voice calls to HR departments. The model generates contextually appropriate questions, interprets varied human responses, and adapts the conversation flow naturally—something rule-based systems simply cannot achieve.

**Email Intelligence**: Incoming HR responses are processed through Gemini to classify verification status (confirmed, disputed, pending) using semantic understanding rather than rigid keyword matching.

**1M Token Context Window**: This is where Gemini 3 truly shines for our use case. During comprehensive background checks, we load **all candidate documents simultaneously**—payslips from multiple employers, educational certificates, offer letters, relieving letters, and Form 16s—into a single prompt. The model then cross-references information across these documents to detect inconsistencies: "The candidate claims 5 years at Company A, but their EPFO statement shows only 3 years of contributions." This holistic analysis across 10-15 documents (often 50+ pages) would be impossible with smaller context limits. We also use the extended context to maintain complete verification history during voice calls, allowing the agent to reference earlier conversation points naturally.

Gemini 3 isn't a feature we bolted on—it's the intelligence layer that makes fully autonomous background verification possible for the first time.

---

*Word count: 215 words*
