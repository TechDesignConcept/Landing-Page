---
layout: post
title: "What AICD and ASD guidance asks boards about frontier AI"
date: 2027-02-08
author: "Joshua Argy"
image: "/assets/imgs/azure-policy-governance.png"
excerpt: "ASD and AICD guidance on frontier AI for boards: the six questions AICD suggests directors ask, and what a CIO or CISO can bring to the board for each one."
tags: [security, governance, ai, risk, strategy]
---

In August 2026 the Australian Signals Directorate (ASD) and the Australian Institute of Company Directors (AICD) published [joint guidance for boards](https://www.aicd.com.au/news-media/research-and-reports/asd-board-guidance-frontier-ai-cyber-threats.html) on cyber threats from frontier AI. AICD's [article on the guidance](https://www.aicd.com.au/innovative-technology/digital-business/artificial-intelligence/guidance-frontier-ai-cyber-threats.html) suggests six questions for directors to ask. If you are the CIO or CISO writing the next board paper, those questions are a good outline for it.

This post works from AICD's public pages and not from the guide itself, whose questions may differ. The guide is linked from the first of those pages, and you should read it in full before you cite it in a paper.

## What directors are asked to do

AICD's article lists four immediate and short-term actions for the organisation:

- Secure its attack surfaces, using approved baselines.
- Identify and prioritise vulnerabilities in a timely way.
- Manage legacy systems with compensating controls until they are replaced.
- Strengthen identity and access management.

Among the practical steps are repeatable vulnerability assessment and scanning, and patching within what AICD calls "defined risk-based timeframes", or automatically where the impact is low. The public version of the article gives no number of hours or days. Your organisation has to set the figures, and a director can fairly ask what they are and who approved them.

AICD returned to cyber risk in [December 2026](https://www.aicd.com.au/innovative-technology/digital-business/artificial-intelligence/cyber-how-boards-should-respond-to-rising-cyber-threats.html) with three priorities for boards: strengthen controls, test incident response plans with realistic scenarios, and assess third-party technology risk. Its suggested questions include how fast vulnerabilities are identified, validated and prioritised, and whether key people can be mobilised during holiday periods.

## The six questions, and what to bring

The questions are restated in our words. The right-hand column is our suggestion.

| What directors are prompted to ask | What to bring |
| --- | --- |
| Has our risk tolerance been reviewed for frontier AI threats, and is it still right? | The current risk appetite statement, the date it was last reviewed, and each assumption you would now change. |
| Which parts of the business would be most exposed if frontier AI were used to find and exploit weaknesses? | A one-page list of the systems that face the internet, with the business service each supports and the data it can reach. |
| What legacy technology risk do we carry, and is there a plan to fix it? | A register of legacy systems with an owner, a replacement date and the compensating control in place until then. |
| Is legacy work being put off because its exposure or severity looks low? | The deferred items, with the reason for each, who accepted the risk and when that decision expires. |
| Do we rely on vendors without enough oversight, including of foreign ownership, control or influence? | The vendors with access to your systems or data, what each can reach, and when its ownership was last checked. |
| Can we see the security and resilience of our third and fourth party suppliers? | Your critical suppliers, the evidence you hold for each, and where you hold none. |

You may not have all of this for the first paper. Where the answer is unknown, write that down with an owner and a date for finding out. A gap stated that way gives the board something to follow up at its next meeting.

The second question may need the most preparation, because the list has to come from the systems themselves. An architecture diagram shows what was intended, and a server or test site opened since then may be missing from it. Have the list checked from outside the network as well as from the asset register.

For the December questions, bring the date and result of your last incident response exercise, and the contact roster for the next holiday period.

## Where the ISM timeframes fit

The Information Security Manual (ISM) does give numbers. For a flaw in an internet-facing server with a known working exploit, the December 2026 edition recommends temporary mitigation within four hours of the exploit becoming known. It recommends a permanent fix within 24 hours of the exploit becoming known or a suitable fix becoming available, whichever is later. For a non-critical flaw with no known working exploit, on an asset that is not an online service, an internet-facing server or network device, or a high-risk application, it recommends a fix within two weeks of one becoming available. Our post on the [ISM December 2026 patch timeframes](/blog/ism-december-2026-patch-timeframes-for-azure-teams/) has the full table.

The ISM words its controls as recommendations, so the board paper should say which figures your organisation has adopted. A short table does it: the case, the ISM's recommendation, your adopted timeframe, and the time you achieved on the last real example. The board can then see whether the difference comes from policy or from delivery.

The ISM also helps with the question about deferred legacy work. It recommends that vendor ratings and scores are not the only basis for setting priority (ISM-2174), and it counts asset criticality, exposure and attack paths among the factors (ISM-2173). Where no fix is available, it recommends an ongoing mitigation within the period the fix would have had (ISM-2193, ISM-2194). On that basis, an unsupported system with an open flaw still has a recommended date for its mitigation.

## Finish with a decision

A paper that only reports status leaves directors with nothing to approve. Ask the board to agree the timeframes, to accept any exception by name with an end date, and to fund the work that closes the largest gap. Record what was agreed, and report the achieved times against it in the next paper.

## Where to next

- **The offer:** [Critical Exposure Assessment](/offers/critical-exposure-assessment/), authorised security testing of one target, with fixes for the top findings.
- **The proof:** [State health department - security governance for cloud adoption](/work/state-health-cloud-security/).
- **Related:** [Secure Copilot enablement under the Essential Eight](/blog/secure-copilot-enablement-under-the-essential-eight/).

If you have a board paper to prepare and want to talk through what your team can show, [book a 30-minute fit call]({{ site.booking_url | default: '/contact/' }}).
