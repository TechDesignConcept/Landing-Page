---
layout: post
title: "ISM December 2026 patch timeframes for Azure teams"
date: 2027-01-25
author: "Joshua Argy"
image: "/assets/imgs/defender-for-cloud.png"
excerpt: "The ISM vulnerability timeframes of December 2026, case by case, how they compare with September, and what an Azure platform team needs in place to meet them."
tags: [azure, security, governance, compliance, ism]
---

When a working exploit is known for a flaw in the operating system of an internet-facing server, the December 2026 Information Security Manual (ISM) recommends a temporary mitigation within four hours and a permanent fix within 24. The 24 hours start when the exploit becomes known or a suitable fix becomes available, whichever is later. For the same case, the September 2026 edition recommended 48 hours from the release of the patch.

The figures below come from the [machine-readable ISM](https://github.com/AustralianCyberSecurityCentre/ism-oscal) that the Australian Cyber Security Centre keeps on GitHub. Its README names [cyber.gov.au](https://www.cyber.gov.au/ism/oscal) as the authoritative source, so check a control there before you write it into a standard.

## What the December 2026 ISM recommends

The ISM words these controls as recommendations. In the table, "exposed" is our shorthand for online services, internet-facing servers, internet-facing network devices and high-risk applications. That last group covers software that routinely processes untrusted content, such as browsers, email clients and office suites.

| Control | Case | Assets | Temporary mitigation | Permanent fix |
| --- | --- | --- | --- | --- |
| ISM-2183 | Exploitation against you detected or reasonably suspected | All | 1 hour | 24 hours |
| ISM-2185 | Working exploit known to exist | Exposed | 4 hours | 24 hours |
| ISM-2186 | Working exploit known to exist | Other | 24 hours | 48 hours |
| ISM-2187 | Rated critical, no known working exploit | Exposed | 4 hours | 48 hours |
| ISM-2188 | Rated critical, no known working exploit | Other | None stated | 7 days |
| ISM-2189 | Not critical, no known working exploit | Exposed | None stated | 7 days |
| ISM-2190 | Not critical, no known working exploit | Other | None stated | 2 weeks |

Attack paths to critical or high-value servers, administrative infrastructure or high-value data have their own controls. The ISM recommends mitigating a path within four hours of identifying it if it starts at the internet or involves a high-risk application (ISM-2191), and within 24 hours otherwise (ISM-2192).

The mitigation clock starts when you know of the exploitation, the working exploit or the critical rating, or could reasonably be expected to know (ISM-2178, ISM-2179). The clock for the fix starts when a suitable one is available (ISM-2180) or, if the case has since become more urgent, when it became more urgent or when the fix became available, whichever is later (ISM-2182). If there is no fix, the ISM recommends an ongoing mitigation within the period the fix would have had (ISM-2193, ISM-2194).

## What changed from September 2026

The September edition measured every timeframe from the release of the patch, so the two editions do not always start counting at the same moment. For the operating system of a server, the fix times compare like this:

| Case | Server | September 2026 | December 2026 |
| --- | --- | --- | --- |
| Working exploit known | Internet-facing | 48 hours | 24 hours |
| Working exploit known | Not internet-facing | 48 hours | 48 hours |
| Rated critical, no known exploit | Internet-facing | 48 hours | 48 hours |
| Rated critical, no known exploit | Not internet-facing | 48 hours | 7 days |
| Neither | Internet-facing | 2 weeks | 7 days |
| Neither | Not internet-facing | 1 month | 2 weeks |

Not every timeframe shortened. The fix for a critical flaw with no known exploit, on a server that does not face the internet, went from 48 hours to 7 days. If a working exploit becomes known, that server moves to ISM-2186: mitigation within 24 hours and a fix within 48. An earlier deadline already running is not extended (ISM-2177).

## What an Azure team needs in place

### A current list of what faces the internet

The ISM recommends automated asset discovery at least daily (ISM-1807), from inside and outside the network (ISM-2170).

For the inside view, Azure Resource Graph can query resources across your subscriptions, including public IP addresses. For the outside view, the Defender CSPM plan in Microsoft Defender for Cloud finds internet-facing cloud resources with an outside-in scan, and it includes attack path analysis. Record which assets are exposed, so that whoever is on call knows which timeframe applies.

### Findings that arrive in time

The ISM recommends scanning exposed assets at least daily (ISM-2202) and others weekly (ISM-2203). With Defender CSPM or Defender for Servers Plan 2, Defender for Cloud can scan machines for known vulnerabilities without software installed on them. That scan runs once every 24 hours on a schedule you cannot change, so a four-hour window can open and close between two scans. A machine that is stopped at scan time is missed until a later cycle. The ISM also recommends a prompt targeted check when new intelligence may call for a faster response (ISM-2204), so someone needs to read advisories as they arrive.

### A mitigation you can apply within hours

On Application Gateway, a custom rule in Azure Web Application Firewall is evaluated ahead of the managed rule sets and can block a request pattern. If the policy is in detection mode, the rule only logs. A network security group rule can close a port, but it applies only to new connections, and existing ones stay up.

The ISM recommends verifying each mitigation with a technical mechanism inside the same timeframe (ISM-2195 to ISM-2199), so test for both limits. Prepare the changes in advance, and agree who can approve one at night.

### A release path that fits the window

A 24-hour window has to hold the build, the tests, the approval, the release and the check that the fix worked, because the ISM recommends verifying fixes inside the same timeframe too (ISM-2195 to ISM-2199). Time an ordinary release from commit to production and compare. If an approval check in Azure Pipelines controls production, name enough approvers to cover a weekend. For virtual machines, Azure Update Manager can check for updates and install them on demand. The ISM's guidance says change freezes should not block timely remediation.

### Evidence of when each step happened

For each vulnerability, record when you knew, when the mitigation was applied and verified, when a fix became available, and when it was released and verified. The ISM recommends keeping the item open until the permanent fix is verified (ISM-2200).

Azure holds some of those times for limited periods. The activity log keeps events for 90 days, Update Manager shows 30 days of installation history, and Resource Graph keeps resource changes for 14 days. To keep the activity log for longer, send it to a Log Analytics workspace with a diagnostic setting. Continuous export can send Defender for Cloud recommendations to the same workspace. Then raise the retention period there, because the defaults are 90 days for the activity log table and 30 days for most others. Copy the Update Manager and Resource Graph records you need before they expire. The time you first knew belongs in a ticket, opened when the advisory is read.

## Where to next

- **The offer:** [Critical Exposure Assessment](/offers/critical-exposure-assessment/), authorised security testing of one target, with fixes for the top findings.
- **The proof:** [Arts and culture - penetration test fixes and faster public websites](/work/arts-institution-penetration-test-fixes/).
- **Related:** [Microsoft Defender for Cloud: securing your Azure workloads](/blog/defender-for-cloud-securing-azure-workloads/).

If you want to talk through which of your systems are exposed and what stands between you and these timeframes, [book a 30-minute fit call]({{ site.booking_url | default: '/contact/' }}).
