# Privacy Policy and Data Processing Statement

**Effective Date**: November 5, 2026

**Last Updated**: November 5, 2026

Welcome to Cicori Good Service (hereinafter referred to as "this Site", "we", "us", or "our"). We place high importance on personal privacy and data security. This Privacy Policy and Data Processing Statement (this "Policy") explains how we collect, use, store, transfer across borders, and process your data when you visit, register for, and use the API relay services and related products provided on this Site.

Before registering, invoking our APIs, or using any service on this Site, please read and understand all terms of this statement carefully. **Once you begin using our services, you are deemed to have full knowledge, understanding, and unreserved consent to all contents of this Policy.**

---

## 1. Scope and Purpose of Data Collection

To ensure stable relay service operation, billing settlement, security risk control, and service optimization, we may collect and process the following data:

* **Account Information**: Including but not limited to your registered email address, username, login credentials, API Keys, and transaction records.
* **API Request Data**: Request payloads (Prompts), context messages, generated Completions, function-calling arguments, and multimodal input/output data transmitted through our API relay nodes.
* **Network and Metadata**: Including request timestamps, source IP addresses, User-Agent strings, Model IDs, token consumption statistics, HTTP status codes, network latency, and related performance metrics.

---

## 2. Data Retention Period and Storage Rules

* **Default 90-Day Retention**: Unless otherwise mandated by applicable laws or regulations, all model interaction data routed, processed, and forwarded through this Site (including request prompts, generated responses, and associated metadata) is **retained in full by default for 90 calendar days**.
* **Retention Purpose**: Retained data is used primarily for routine billing verification, system troubleshooting, traffic abuse prevention and risk audits, and assisting upstream model providers with abuse detection.
* **Automated Purging**: Historical interaction logs exceeding the 90-day retention window are periodically overwritten, anonymized, or physically purged via automated batch jobs, while core financial billing records and token ledger entries may be archived separately for longer periods as required for compliance.

---

## 3. Use of Data for Model Training and Algorithm Improvement

* **Scope of Data Reuse**: You expressly acknowledge and agree that **this Site, as well as connected downstream core technology partners and foundation model developers, may de-identify and anonymize portions of interaction data (Prompts/Completions) transmitted through the platform for iterative model training, fine-tuning, safety alignment, and algorithmic performance evaluation.**
* **Commercial Confidentiality Notice**: Because portions of data may enter the aforementioned training and optimization pipelines, **we strongly advise against transmitting any unencrypted trade secrets, sensitive Personally Identifiable Information (PII), private financial credentials, or core intellectual-property source code in API calls.** If you transmit such information, you bear sole responsibility for any resulting data exposure risks.

---

## 4. Account Deletion and Data Independence Statement

* **Scope of Account Deletion**: You may submit a deletion request or delete your account at any time in the Site console. Deleting an account removes your login credentials, disables all associated API Keys, and halts future billing.
* **Special Notice on Independent Data Retention**: **Deleting or terminating your account on this Site does not equate to, nor automatically trigger, simultaneous deletion of historical data retained under Sections 2 and 3 above.**
* Historical interaction logs and transmission records still within their 90-day retention window will remain in isolated cold backups or audit stores until they expire and are naturally purged.
* Data that has already entered anonymization pipelines, dataset preprocessing workflows, or derived model parameter weights cannot be reverse-located, traced back, or individually withdrawn and deleted.

---

## 5. Regional Service Restrictions and Cross-Border Data Transfer Warning

* **Explicit Regional Exclusion**: **This Site expressly does not provide services to users, legal entities, or devices located within Mainland China (excluding Hong Kong, Macao, and Taiwan).** Our service positioning, server deployments, and infrastructure are all located in jurisdictions outside Mainland China.
* **Cross-Border Data Transfer Risk Notice**:
* If you are physically located in Mainland China and access or invoke our APIs by bypassing regional restrictions on your own (including without limitation using proxy tools or cross-border dedicated lines), your network communications constitute **outbound data transmission and cross-border data access**.
* You are solely responsible for understanding and strictly complying with applicable Mainland Chinese laws and regulations—including the Cybersecurity Law, Data Security Law, and Personal Information Protection Law of the People's Republic of China—regarding outbound transfer of important data, cross-border flow of personal information, and security assessment requirements.
* This Site assumes no compliance-review liability for any user's cross-border data input, export, transmission, or processing conducted in violation of local laws and regulations. Any regulatory investigations, network blocks, administrative penalties, or civil/criminal legal consequences arising from such non-compliant actions shall be borne solely by the operating party.

---

## 6. Third-Party Model Provider Disclaimer

This Site acts solely as a technical service provider for API routing and interface relaying. Your requests are ultimately delivered to the corresponding large language model providers (including without limitation OpenAI, Anthropic, Google, Meta, and their hosted cloud platforms) for computation and inference.

* Each independent model provider maintains its own separate data usage policies and risk-control frameworks.
* Provider-side transient storage, content moderation, and model weight update practices are governed by each third party's end-user agreements; this Site assumes no joint or vicarious liability for the internal practices of such independent external third parties.

---

## 7. Policy Revisions and Effective Date

We reserve the right to amend this Privacy Policy at any time. In the event of material changes affecting data processing rules or retention periods, we will publish an update notice via the Site console announcement board or your registered email address. Your continued API usage or login after policy updates take effect constitutes your acceptance of the revised terms.
