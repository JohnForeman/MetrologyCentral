---
layout: post
title: "When AI Becomes the Operating System of Manufacturing"
date: 2027-01-01
author: John Foreman
categories: [metrology, manufacturing, AI]
excerpt: "What if AI could follow a cylinder head from design through machining and inspection, then use the measurement results to help engineers make production decisions?"
---

A little over a year ago, while developing a retrieval-augmented generation (RAG) system, I wrote about how organizations might have to change the way they store and format information to make it accessible to AI.

At the time, I was struggling to extract useful information from PowerPoint presentations, Word documents, spreadsheets, PDFs and older documentation. Much of the effort went into preparing that information so the AI could work with it.

Today, I am beginning to look at that problem from the opposite direction. Why should an engineer have to restructure decades of knowledge to accommodate a computer when the computer is becoming capable of understanding the way that knowledge already exists?

That change has implications well beyond document management. I believe it will fundamentally change how we design products, manufacture them, inspect them and develop the software that supports all of those activities.

## From an engine design to a manufacturing operation

Imagine that an automotive manufacturer is developing a new cylinder head.

We start by defining what that cylinder head needs to accomplish: engine performance, combustion requirements, thermal behavior, durability, material, packaging, cost and the anticipated production volume.

Now imagine giving an AI system access to the manufacturer's engineering history. It can review previous cylinder-head designs, CAD models, simulation results, engineering changes, material specifications, manufacturing experience and lessons learned from quality problems on previous products.

Working with engineering specialists and the appropriate design and analysis tools, it could help develop the new design, evaluate alternatives and identify risks before a physical prototype is built.

Next, it could take that design and develop the manufacturing process. What needs to be cast? Which surfaces need to be milled? Which bores need to be machined, holes drilled and tapped, valve seats installed and press fits controlled? What fixtures, cutters, machines and inspection equipment will be required?

Give that same system the annual production requirement, available machine capacity, historical cycle times, changeover times, maintenance history and expected scrap rates. It could propose the number of machining stations and production lines needed, balance the operations, identify likely bottlenecks and compare different equipment configurations.

The design, process, equipment selection and capacity planning are no longer separate exercises that each start from a different set of documents. They become parts of one connected engineering workflow.

The interesting part is that most established manufacturers already have much of the knowledge needed to do this. It is just scattered throughout the organization.

## The knowledge matters more than the file format

Manufacturing companies have spent decades creating valuable information. CAD models, drawings, CNC programs, coordinate measuring machine (CMM) programs, Excel spreadsheets, PDFs, work instructions, gauge records, tool setting data, leak-test results, maintenance records and statistical process control data all contain knowledge about how a product was designed and manufactured.

The problem is that we have historically organized that knowledge around the software that created it.

One department has an inspection plan in Excel. Another has the CNC programs. A quality engineer has a separate reporting application. Production data goes into a factory information system. A change in one system may require somebody to manually update another.

We spend an enormous amount of engineering time simply making information usable by the next person or the next piece of software.

Modern AI can increasingly interpret different types of information and use specialized tools to extract what it needs. It can then decide whether a particular task calls for a database, indexed documents, Markdown files or another storage method.

This does not mean the original records, revisions, units and traceability are no longer important. They are critical. What is becoming less important is the requirement that every department adopt the same file format or manually translate its information just so another application can understand it.

The objective should be to make the knowledge accessible, not to force people to spend their time maintaining artificial boundaries between formats and applications.

## Could AI make some exchange standards obsolete?

Think about what we are trying to accomplish with model-based definition (MBD). I put a design requirement on a model in one piece of software and I expect another piece of software to understand it. How much of the work we do with standards like STEP AP242 and QIF is driven by the fact that the people who wrote both applications had to agree ahead of time on how to store and exchange that information?

Go back to our cylinder head. Suppose I ask my AI to create the model, save it as a STEP file, if I even need one, and build me a simple interface so I can select the valve-guide bores, apply the geometric dimensioning and tolerancing (GD&T) requirements and save them in the CAD file.

Now suppose the file also documents how it stores those requirements, how each one is linked to the geometry and how it identifies the datum features. When I send that file to a supplier, could their AI read the description and work out how to interpret the data without either of us having agreed on a common file format?

As a metrologist, I would want the supplier to show me which bores they intend to inspect, which datum features they will use and how they will evaluate the tolerance. We still have to agree on what the GD&T means. But if we can verify that we both understand the requirement the same way, why do we have to agree in advance on how to store it?

## What happens to CNC and CMM programming?

In machining, an AI-managed workflow could use the engineering design and approved process plan to generate the operations, select appropriate machining strategies and prepare code for the specific controller. It could use simulation, machine definitions, tooling and fixture models to check the proposed program before it is released.

The same concept applies to dimensional metrology, the discipline I have worked in since 1990.

Instead of beginning with the question, “How do I write a CMM program for this part?” we can begin with the inspection requirement.

The AI knows which part and revision are being produced, which manufacturing operation has just been completed, which features require inspection, the tolerances, the fixture, the available probes and the capabilities of the physical CMM.

It can generate the inspection routine using the appropriate machine and measurement tools. The operator loads the part, selects the operation and runs the approved inspection.

Do we ultimately care whether that routine was written in DMIS, another programming language or generated directly through a machine-specific interface? From the operator's perspective, what matters is that the correct features are inspected, the measurement system is capable of meeting the requirement, and the results can be trusted.

The software still needs to validate clearances, probing strategies, alignment and measurement methods. A calibrated CMM alone does not guarantee a valid measurement. But the operator should not have to concern themselves with the underlying programming language unless their job requires it.

## From inspection results to manufacturing decisions

Consider what happens after the part is measured today.

A CMM, a line-side gauge or a leak-test machine produces results. Those results may need to be translated or exported into another format before they can be processed by a statistical process control (SPC) application, a quality reporting system or a factory information system.

A quality engineer may then spend time creating charts, investigating failures and preparing reports for production.

In the future, I expect much of that work to happen continuously in the background. The AI can retrieve results from the different measurement systems, associate them with the correct part, operation and feature, and make the information available to anyone with the appropriate access.

A quality engineer could simply ask:

- Show me all the features that failed during the last shift.

- Calculate Cp and Cpk for the valve-guide bore on Operation 40, using the correct subgrouping and time period.

- Compare the results from the CMM with the line-side gauge and identify where the measurement systems disagree.

- Show me whether the change in bore size correlates with tool life, machine, shift or fixture.

- Give me a report in a format I can take to the shop floor.

There is another opportunity here that is especially familiar to metrologists. The coordinate system used by the CMM often differs from that of the CNC machine or the hard gauge. A deviation in a particular direction on the CMM does not necessarily correspond to the same direction on the machine tool.

With verified relationships between those coordinate systems, the AI can use deterministic geometry calculations to translate the measured deviation into the machine's coordinate frame and recommend the appropriate correction for engineering review.

A production system could flag a failure immediately, identify potentially affected parts, present the appropriate information and support a controlled corrective action. Instead of moving data from one application to another, we move directly from information to a decision.

## Will we still need software interfaces?

This is one of the questions I find most interesting.

We have spent decades developing software around fixed menus, dialog boxes, toolbars and buttons. We think about a new application by asking what the interface should look like and what features we need to add.

But what if the interface becomes something the AI can create or adapt to the task?

A CMM operator might say, “Show me the operations for this cylinder head and give me a button to run Operation 40.” A quality engineer working with the same system might request a capability dashboard. A production manager might ask for a view of machine utilization and upcoming bottlenecks.

Each person is working with the same underlying knowledge and tools but sees an interface appropriate for their role.

That does not mean that every factory will become a collection of chat windows. Manufacturing environments can be loud, and people wearing gloves or working around equipment need dependable, tactile controls. Fixed screens and physical stop controls will continue to serve important purposes. Vision systems may also help identify the part, its orientation or its setup and adapt the operator's workflow accordingly.

The larger question is whether every specialized software package still needs to have its own comprehensive interface.

We are already seeing this thinking extend to operating systems. [Omarchy](https://omarchy.org/) is an agent-friendly Linux distribution that supports AI-assisted system customization, troubleshooting and local models. It is not a replacement for the operating-system kernel, but it is an example of how the relationship between the user, the computer and the software is starting to change.

In five years, the way we interact with a computer may look very different from the way we interact with one today.

## The future of the software company

AI is also changing how software itself is developed.

I have experienced firsthand how rapidly an idea can move from a conversation to a functioning application. I can describe what I want, have an AI coding agent create a working implementation, run it, test it and refine it in successive iterations. Work that once required significant time just to produce the initial code can now reach the testing stage much faster.

That is a tremendous force multiplier. It also changes the developer's role. The value increasingly comes from understanding the problem, defining the desired outcome, connecting the right tools, establishing the rules and verifying that the result works.

If a software company thinks its biggest asset is the ability to write code or build a user interface, I believe it needs to rethink its position. AI makes it much easier for a new company, or even a small team with deep industry knowledge, to recreate the functions of traditional applications and develop alternatives tailored to a particular workflow.

Look at what happened in the automotive industry. Japanese manufacturers expanded their global market share in part by developing different approaches to manufacturing, quality and productivity. Korean manufacturers followed, and more recently new competitors have entered from markets that had little presence in the global automotive industry decades ago.

Established companies had enormous advantages in physical infrastructure, expertise and market recognition. Yet those advantages did not protect them from competitors who found better ways to meet the needs of the market.

I believe AI will create a similar scenario in industrial software. Some of the companies that will take market share from today's major software providers may not even exist yet.

The winners may be those that make their expertise, algorithms and equipment accessible to AI agents, rather than those that simply add a chatbot to an existing interface.

We will still need reliable device interfaces, communication standards, precise numerical algorithms, security and deterministic equipment controls. But the software that connects them, translates information and presents it to people will increasingly be generated and coordinated by AI.

## Manufacturing companies need to start adapting now

The question for business leaders is not whether to buy another AI application. It is how to prepare the organization for AI to participate in the entire manufacturing process.

I would start with a few practical steps:

1. **Identify where your manufacturing knowledge lives.** Include historical engineering files, programs, procedures, inspection results and the expertise of experienced employees. Make it accessible within appropriate security and permission boundaries.

2. **Map the interfaces between design, production and quality.** Identify the places where people manually translate data, recreate programs, move files or repeat work that another department has already done.

3. **Give AI access to the right tools, not just documents.** Connect approved sources of information and validated engineering, simulation and analysis functions. Preserve the ability to trace a result to its source.

4. **Start with one complete, controlled workflow.** An inspection plan to a verified CMM routine, followed by result interpretation and a report for production, is a practical example. Measure the time saved, accuracy, reliability and consistency against the existing process.

5. **Change how software is developed.** Use AI coding agents to build and test improvements rapidly, and design new capabilities so they can be used by agents as well as people.

Above all, make engineering accountability part of the system from the beginning. An AI proposal is not an approved design, an unverified program is not ready to run a machine, and a suggested offset is not authorization to change a production process. The standards we apply to real-world manufacturing must remain in place even as the way we accomplish the work changes.

## Where do we go from here?

I cannot predict exactly what manufacturing software will look like in four or five years. The rate of change I have personally witnessed in AI makes any detailed prediction difficult.

But I am convinced that we need to stop thinking about AI as another piece of software to install alongside all the other applications we currently use.

We need to start thinking about how AI will connect the knowledge, equipment, people and decisions that make up the entire manufacturing operation.

For decades, we have built software around the individual tasks people need to accomplish. We have created separate applications for design, machining, inspection, analysis and reporting, and then spent considerable time finding ways to make those applications work together.

What if the next generation of manufacturing software is not a collection of applications at all, but an AI-managed environment where we describe what needs to be accomplished and the system determines which tools and information are required to accomplish it?

The expertise, equipment and engineering discipline still matter. In fact, they will probably matter more.

The competitive advantage will belong to the organizations that can connect those assets to AI and use them more effectively than their competitors.

It is time to start building for that future.
