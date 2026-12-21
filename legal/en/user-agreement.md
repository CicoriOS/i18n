# Terms of Service and User Agreement

**Effective Date**: November 5, 2026

**Operator**: Cicori Good Service (hereinafter referred to as "CGS", "we", "us", or "our")

Welcome to Cicori Good Service ("CGS"). Before accessing, registering an account, adding funds, or invoking any API relay nodes, compute routing, or related technical services provided by CGS, please read and understand this Terms of Service and User Agreement (this "Agreement") carefully.

**By registering an account, generating an API Key, completing a top-up, or initiating any API request, you acknowledge that you have read, fully understood, and unconditionally accepted all terms of this Agreement.**

---

## 1. Nature of Service and Technical Role

1.1 **Relay and Routing Service**: CGS operates solely as a neutral technical service provider offering distributed compute proxying, protocol translation, and API route scheduling. CGS does not directly generate large-model output, nor does it make any express or implied warranties regarding the accuracy, completeness, truthfulness, or availability of content returned by upstream model providers.

1.2 **Third-Party Model Dependency**: Because underlying large language models are independently hosted and operated by third-party providers, CGS will assist with troubleshooting within technically feasible bounds for request failures or latency caused by upstream outages, rate limits, policy changes, or network fluctuations, but assumes no liability for any resulting indirect business losses.

---

## 2. Content Safety Standards and Strictly Prohibited Conduct

When using any model interface provided by CGS, you must strictly comply with industry safety red lines and applicable local laws. **You are strictly prohibited from using CGS APIs directly, indirectly, or as an aid to generate, induce, or distribute any of the following content**:

* **Child Exploitation and Abuse**: Any form of Child Sexual Abuse Material (CSAM), child sexual exploitation, or violence targeting minors.
* **Extreme Violence and Self-Harm**: Content promoting suicide, self-harm, extreme mutilating violence, terrorism, extreme hate speech, or incitement of group hatred.
* **Cyberattacks and Hacking**: Generating malware, ransomware, AV-evading trojan code, automated attack payloads targeting critical information infrastructure, or phishing lures.
* **High-Risk Physical Harm and Contraband Manufacturing**: Instructions for designing or manufacturing weapons of mass destruction, chemical or biological weapons, explosives, firearms, or controlled hazardous substances/narcotics.
* **Unauthorized Intimate Imagery and Illicit Operations**: Generating non-consensual deepfake pornography, stealing private personal data, telecom/online fraud scripts, or automated illicit/gray-market scripts.

**Enforcement Measures**: Upon detection or receipt of an abuse report, CGS reserves the right, **without prior notice**, to immediately trip circuit breakers on requests, revoke API Keys, and permanently terminate accounts. Any remaining balance on an account banned for violations will be forfeited in full as liquidated damages and will not be refunded.

---

## 3. Multi-Region Provider Differential Moderation Terms

3.1 **Heterogeneous Model Scheduling**: CGS aggregates model compute nodes located across multiple global jurisdictions.

3.2 **Mainland China Supply-Chain Compliance Restrictions**: **If a specific model or underlying compute provider you invoke originates within Mainland China (such as domestically hosted models or dedicated private nodes in Mainland China), those nodes are strictly governed by local laws, regulations, and regulatory requirements.**

* Such model nodes deploy strict pre-inference and post-inference content safety moderation pipelines;
* **Transmitting or generating any content involving politically sensitive subjects, territorial sovereignty, national security, ideology, or topics and terms expressly prohibited by local regulators is strictly forbidden**;
* If your request content triggers safety filtering on a Mainland node—resulting in immediate blocking, safety error responses (such as `content_filter`), score degradation, or permanent upstream risk-control penalties—you bear sole responsibility for the resulting token/quota consumption and failed requests.

---

## 4. Billing, Payment Settlement, and Risk-Control Rules

4.1 **Supported Payment Methods**: To ensure cross-border settlement efficiency and fund security, CGS currently supports only the following two settlement channels:

* **Cryptocurrency Payment**: **USDT** (Tether USD) settled over officially designated decentralized networks and contract addresses only;
* **Redeem Codes**: Digital top-up codes obtained through CGS-authorized resellers or designated official channels.

4.2 **Top-Up and Refund Policy (Strictly Non-Refundable)**:

* You should carefully evaluate your business usage and testing needs before topping up.
* **All funds credited to a CGS account via USDT or a Redeem Code are strictly non-refundable once confirmed on-chain or once the code is redeemed.**
* CGS assumes no liability for compensation or reimbursement if your API Keys are leaked, abused, or stolen due to improper safekeeping, or if balance is consumed due to your own network misconfiguration.

4.3 **Self-Borne Blockchain Transfer Risk**:

* When topping up with USDT, you must independently verify the deposit network (such as TRC20 / ERC20) and destination wallet address.
* **CGS is unable and under no obligation to recover on-chain assets lost due to selecting an incorrect network, entering a wrong address, omitting a Memo/Tag, or transferring an unsupported token.**

---

## 5. Financial Documentation and Reimbursement Vouchers

5.1 **Voucher Request Mechanism**: Given the cross-border nature of our operations and multi-currency settlement channels, instant electronic invoices are not issued by default. If an enterprise or individual developer requires a reimbursement voucher, Proforma Invoice, or stamped Receipt:

* You must submit a request through the platform ticket system or our designated official business support email;
* The request must specify your Account ID, corresponding Transaction Hash (TxID) or Redeem Code details, billing entity title, corporate tax identification number, and exact currency and amount.

5.2 **Response SLA**:

* CGS finance specialists will provide an official response via email or ticket within **3 business days** of receiving a complete, compliant request, along with a verified electronic reimbursement voucher.
* Response timelines are extended accordingly during statutory holidays or blockchain congestion reconciliation periods.

---

## 6. Service Availability and Disclaimers

6.1 **Best-Effort Delivery**: CGS strives to maintain high-availability API gateways and node load balancing, but under no circumstances guarantees 100% uninterrupted operation. Scheduled maintenance, data center migrations, upstream provider outages, DDoS attacks, and backbone network disruptions constitute force majeure.

6.2 **Limitation of Liability**: To the maximum extent permitted by applicable law, whether arising from breach of contract, tort, or any other cause of action, CGS's total cumulative liability to you for providing these technical services shall in no event exceed the **total valid service fees actually paid by you to CGS during the 30 calendar days immediately preceding the event giving rise to the dispute**.

---

## 7. Amendments and Governing Jurisdiction

7.1 **Amendments**: CGS reserves the right to modify these terms at any time in accordance with business evolution and compliance requirements. Updated terms will be published directly on the official platform website. Your continued API usage or maintenance of an account after updates take effect constitutes acceptance of the revised terms.

7.2 **Dispute Resolution**: Any dispute arising out of or relating to this Agreement shall first be resolved through friendly consultation between the parties; failing resolution, the dispute shall be submitted to a court of competent jurisdiction in the jurisdiction where CGS's operating entity is registered.
