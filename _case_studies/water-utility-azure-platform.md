---
title: "Water utility - Azure landing zone architecture, standards and delivery"
client: "Confidential - water utility and critical infrastructure operator"
industry: "Water · Critical Infrastructure"
year: "2026 to present"
role: "Architecture and delivery lead"
contracted: company
services:
 - Landing Zones
 - DevOps & Automation
summary: "Wrote the Azure landing zone architecture and the standards for workloads that land on it, and led the team that took it into production, with a secured network hub, policy as code, workload vending and an integration platform."
---

## Challenge

The utility's Azure estate was a constrained, brownfield environment in a single subscription. The target was a management group hierarchy aligned to the Cloud Adoption Framework, with separate platform subscriptions for connectivity, identity, management and security.

## Approach

Our principal wrote the target-state architecture, which sets the design boundaries and principles that later delivery follows. The standard for workloads that land on the platform is a reference architecture with numbered requirements.

Our principal leads the delivery team day to day. Internal engineers and vendor consultants work to one set of engineering standards, and our principal approves pull requests and production releases.

The platform includes:

- A secured regional network hub on Azure Virtual WAN.
- Policy as code, which checks or enforces naming, tagging, access and logging rules when a resource is created.
- Workload vending, which sets up a new workload's subscription, budget, access groups and identities, along with a repository and its pipelines.
- An integration platform on Azure API Management across development, test and production, with its configuration held as code and a standard function app pattern.

## Outcome

The landing zones went into production through formal change control, with design authority endorsement. A new workload now gets its landing zone from one request, and the first integration has been released to production.

Project teams and vendors can cite the standard's requirements in their designs, which saves describing the platform again each time.
