---
title: "State government - hub-and-spoke Azure network across two tenancies"
client: "Confidential - state government"
industry: "Government"
year: "2022"
role: "Technical lead"
services:
 - Security Solutions
 - Infrastructure Optimisation
summary: "Replaced an over-segmented Azure network with a hub-and-spoke model across two tenancies, with one firewall and one web application firewall in each."
description: "Our principal replaced a state government's over-segmented Azure network with a hub-and-spoke model across two tenancies, which reduced cost."
---

## Challenge

The Azure network was over-segmented, which was causing excess cost and delay. It had four firewalls and six web application firewalls.

## Approach

Our principal led the redesign, and proposed and implemented a hub-and-spoke model across two tenancies. Internal traffic is segmented through Azure Firewall, and external ingress is managed through Azure WAF.

## Outcome

The network went from four firewalls and six web application firewalls to one of each per tenancy. The new design reduced cost and simplified operations.
