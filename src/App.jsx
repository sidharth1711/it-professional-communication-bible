import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Check,
  RotateCcw,
  BookOpen,
  Search,
  Eye,
  EyeOff,
} from 'lucide-react';

// All 240 phrases from:
// "The IT Professional's Communication Bible"
// are embedded directly in this file so the app is fully static and Vercel-ready.
const PHRASES = [
  {
    "id": "p1",
    "number": 1,
    "title": "I wanted to loop you in on...",
    "hindi": "मैं आपको इस मामले में अपडेट देना चाहता था / शामिल करना चाहता था।",
    "whenToUse": "Use this when proactively updating a manager, tech lead, or peer about a key decision, project progress, or sudden change.",
    "example": "Sprint Standup / Slack Sync: \"Hi Rahul, I wanted to loop you in on the database migration plan before we push the deployment to staging.\"",
    "tip": "Managers love proactive visibility. Using \"loop you in\" shows strong ownership and prevents last-minute surprises without sounding overly formal.",
    "upgrade": "* Normal: I want to tell you about the project updates. * Executive: \"I wanted to loop you in on the project's current milestone and upcoming deliverables.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Read aloud 3 times: \"I wanted to loop you in on the pipeline error.\" Now replace \"pipeline error\" with your own current project blocker and speak without reading.",
    "exercise": "I wanted to _________ you in on the performance testing results. (Answer: loop)",
    "takeaway": "Proactive alignment builds leadership trust and keeps stakeholders in sync."
  },
  {
    "id": "p2",
    "number": 2,
    "title": "Based on my assessment...",
    "hindi": "मेरी जाँच और समझ के हिसाब से...",
    "whenToUse": "Use this when offering a technical recommendation, architecture proposal, or decision backed by data or experience.",
    "example": "Technical Architecture Discussion: \"Based on my assessment, migrating this workflow to a serverless architecture will reduce infrastructure costs by 30%.\"",
    "tip": "This instantly replaces casual phrases like \"I think\" or \"In my opinion\" with authoritative, analytical framing that commands respect.",
    "upgrade": "* Normal: I think this cloud provider is better for us. * Executive: \"Based on my assessment, Cloud Provider A offers superior long-term scalability for our workload.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud with conviction: \"Based on my assessment, Option B minimizes production downtime during deployment.\"",
    "exercise": "Based on my __________, the deployment will require a two-hour maintenance window. (Answer: assessment)",
    "takeaway": "Frame your opinions as data-backed assessments to sound like a decision-maker."
  },
  {
    "id": "p3",
    "number": 3,
    "title": "I am currently bandwidth-constrained.",
    "hindi": "मेरे पास अभी काम का काफी बोझ है / समय की कमी है।",
    "whenToUse": "Use this to professionally manage workload expectations or decline additional ad-hoc tasks without sounding defensive or lazy.",
    "example": "Task Allocation Sync: \"I would love to take on the UI refactoring, but I am currently bandwidth-constrained with the payment gateway release.\"",
    "tip": "Focusing on capacity constraints rather than personal reluctance preserves your image as a high-performer while setting firm boundaries.",
    "upgrade": "* Normal: I am very busy right now, I can't do this extra task. * Executive: \"I am currently bandwidth-constrained, but I can review this task first thing tomorrow morning.\"",
    "confidence": "🔴 Executive",
    "speaking": "Practice saying firmly and calmly: \"I am currently bandwidth-constrained to take on an additional sprint item.\"",
    "exercise": "Due to the upcoming release, our engineering team is currently bandwidth-__________. (Answer: constrained)",
    "takeaway": "Setting clear capacity boundaries protects deliverable quality and prevents burnout."
  },
  {
    "id": "p4",
    "number": 4,
    "title": "Let's take this offline.",
    "hindi": "इस मुद्दे पर हम मीटिंग के बाद अलग से बात करते हैं।",
    "whenToUse": "Use this in group meetings when a sub-topic becomes too granular, highly technical, or irrelevant to the rest of the attendees.",
    "example": "Daily Standup: \"That's a valid edge case, Priyesh. Let's take this offline so we don't block the rest of the team's standup.\"",
    "tip": "Demonstrates strong meeting facilitation skills and respect for collective time—a key marker of leadership maturity.",
    "upgrade": "* Normal: Stop discussing this here, we are wasting everyone's time. * Executive: \"That's a detailed topic—let's take this offline right after the call to align on the technical specifics.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say smoothly: \"Let's take this offline and align directly with the lead security engineer.\"",
    "exercise": "To respect everyone's time, let's take this architecture discussion __________. (Answer: offline)",
    "takeaway": "Protect meeting momentum by deferring deep-dive side discussions."
  },
  {
    "id": "p5",
    "number": 5,
    "title": "My primary focus today is...",
    "hindi": "आज मेरा मुख्य ध्यान / प्राथमिकता इस काम पर है...",
    "whenToUse": "Use this during daily standups or morning updates to communicate high-priority impact rather than listing mundane daily routines.",
    "example": "Scrum Standup: \"My primary focus today is resolving the authentication token bug so the QA team can begin regression testing.\"",
    "tip": "Managers don't want a full checklist of minor tasks; they want to know the single highest-value objective you are driving forward.",
    "upgrade": "* Normal: Today I am doing coding and checking emails. * Executive: \"My primary focus today is finalizing the API endpoints for the client demo.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say aloud: \"My primary focus today is optimizing the SQL query performance.\"",
    "exercise": "My primary __________ today is stabilizing the staging pipeline. (Answer: focus)",
    "takeaway": "Highlighting your top priority projects clarity and business alignment."
  },
  {
    "id": "p6",
    "number": 6,
    "title": "Could you clarify the acceptance criteria?",
    "hindi": "क्या आप इस काम की सफलता के मापदंड स्पष्ट कर सकते हैं?",
    "whenToUse": "Use this when user stories, requirement documents, or assigned Jira tickets are vague or missing clear deliverables.",
    "example": "Refinement Call: \"Before I begin developing this workflow, could you clarify the acceptance criteria for error handling?\"",
    "tip": "Prevents rework and scope creep. Asking for acceptance criteria shows precision engineering discipline.",
    "upgrade": "* Normal: I don't understand what you want me to make. * Executive: \"Could you clarify the acceptance criteria so I can ensure our solution hits the exact target?\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Repeat 3 times: \"Could you clarify the acceptance criteria for this user story?\"",
    "exercise": "Could you __________ the acceptance criteria before we lock down the sprint backlog? (Answer: clarify)",
    "takeaway": "Clear criteria upfront eliminate mid-sprint surprises and rework."
  },
  {
    "id": "p7",
    "number": 7,
    "title": "I have a quick clarification regarding...",
    "hindi": "मुझे इस विषय पर एक छोटा सा स्पष्टीकरण चाहिए...",
    "whenToUse": "Use this instead of saying \"I have a doubt.\" In global IT, \"doubt\" implies distrust, whereas \"clarification\" indicates active listening.",
    "example": "Client Sync: \"I have a quick clarification regarding the data retention policy mentioned in slide four.\"",
    "tip": "Eliminating the word \"doubt\" is one of the fastest ways to sound natural and confident in international teams.",
    "upgrade": "* Normal: Sir, I have a doubt in this requirement. * Executive: \"I have a quick clarification regarding the payload structure for this endpoint.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say naturally: \"I have a quick clarification regarding the deployment timeline.\"",
    "exercise": "I have a quick __________ regarding the third-party API limits. (Answer: clarification)",
    "takeaway": "Replace \"I have a doubt\" with \"I have a quick clarification\" for global professional credibility."
  },
  {
    "id": "p8",
    "number": 8,
    "title": "We need to factor in...",
    "hindi": "हमें इस बात/चीज को भी ध्यान में रखना होगा...",
    "whenToUse": "Use this when reminding team members to account for hidden constraints, technical dependencies, testing buffer, or risks.",
    "example": "Sprint Planning: \"While estimating this epic, we need to factor in the time required for security compliance sign-off.\"",
    "tip": "Shows foresight and enterprise-level thinking. Executives look for engineers who anticipate indirect dependencies.",
    "upgrade": "* Normal: Don't forget that testing takes time too. * Executive: \"We need to factor in end-to-end integration testing before committing to this delivery date.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"We need to factor in potential API rate limits when designing this pipeline.\"",
    "exercise": "We need to __________ in the team's planned holiday leaves during sprint estimation. (Answer: factor)",
    "takeaway": "Anticipate technical and operational dependencies early in the planning phase."
  },
  {
    "id": "p9",
    "number": 9,
    "title": "I'll circle back with you once...",
    "hindi": "जैसे ही यह काम पूरा होगा, मैं आपसे दोबारा संपर्क करूँगा/करूँगी।",
    "whenToUse": "Use this to close a conversation with a clear promise of follow-up after completing a prerequisite task.",
    "example": "Cross-Functional Sync: \"I'll circle back with you once the DevOps team grants the cluster permissions.\"",
    "tip": "Establishes an explicit follow-up trigger, ensuring communication loops are closed neatly.",
    "upgrade": "* Normal: I will tell you later after I finish checking. * Executive: \"I'll circle back with you once I complete the root-cause analysis.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say with steady tone: \"I'll circle back with you once the test build passes in staging.\"",
    "exercise": "I'll circle __________ with you once I review the architecture diagram. (Answer: back)",
    "takeaway": "Always define the trigger point when promising a follow-up."
  },
  {
    "id": "p10",
    "number": 10,
    "title": "To ensure alignment, let's...",
    "hindi": "सबकी एक जैसी समझ और सहमति बनाए रखने के लिए, चलिए...",
    "whenToUse": "Use this before summarizing key decisions, confirming next steps, or sending a follow-up email after a call.",
    "example": "Project Alignment Call: \"To ensure alignment across both teams, let's document the agreed API contract in Confluence.\"",
    "tip": "Using the word \"alignment\" signals leadership mindset—focusing on consensus and clarity across teams.",
    "upgrade": "* Normal: Let's write down everything so no one forgets. * Executive: \"To ensure alignment, let's circulate a brief summary of today's action items.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"To ensure alignment, let me quickly share my screen and walk through the proposed plan.\"",
    "exercise": "To ensure __________, let's schedule a 15-minute sync with the product manager. (Answer: alignment)",
    "takeaway": "Explicitly drive alignment to avoid misunderstandings down the road."
  },
  {
    "id": "p11",
    "number": 11,
    "title": "I'd like to push back on...",
    "hindi": "मैं इस विचार / समय-सीमा का सम्मानपूर्वक विरोध करना चाहता हूँ...",
    "whenToUse": "Use this when you respectfully disagree with an unrealistic deadline, feature scope, or architectural choice proposed by a manager, client, or stakeholder.",
    "example": "Sprint Planning Call: \"I'd like to push back on the two-day estimate for this integration. We need at least four days to write comprehensive unit tests.\"",
    "tip": "\"Pushing back\" shows strategic thinking and confidence. Great managers respect engineers who protect quality over blindly saying \"yes.\"",
    "upgrade": "* Normal: No, this timeline is impossible and wrong. * Executive: \"I'd like to push back on this timeline based on our current testing constraints.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud with a calm, assertive voice: \"I'd like to push back on adding new scope mid-sprint.\"",
    "exercise": "",
    "takeaway": "Respectful pushback establishes you as a thoughtful professional, not just an order-taker."
  },
  {
    "id": "p12",
    "number": 12,
    "title": "What is the expected ETA for...?",
    "hindi": "इस काम के पूरे होने का अनुमानित समय क्या है?",
    "whenToUse": "Use this to ask team members or dependent vendor teams for estimated delivery times without sounding demanding or aggressive.",
    "example": "Slack Channel Sync: \"Thanks for the update, Dev team. What is the expected ETA for the staging deployment?\"",
    "tip": "Using \"ETA\" (Estimated Time of Arrival) keeps conversations professional, crisp, and focused on delivery timelines.",
    "upgrade": "* Normal: When will you finish this work? * Executive: \"What is the expected ETA for resolving the API latency blocker?\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say smoothly: \"What is the expected ETA for the security audit report?\"",
    "exercise": "",
    "takeaway": "Ask for ETAs to track dependencies clearly while maintaining a professional tone."
  },
  {
    "id": "p13",
    "number": 13,
    "title": "Let me double-check and confirm.",
    "hindi": "मुझे एक बार फिर से जाँच करने दीजिए, फिर मैं पुष्टि करता हूँ।",
    "whenToUse": "Use this when you don't know an exact technical answer or metric during a live call and want to avoid giving wrong information.",
    "example": "Client Review Meeting: \"I believe the database supports this load, but let me double-check with our database lead and confirm by end of day.\"",
    "tip": "It is far better to verify than to guess on a call. This phrase builds credibility by showing accuracy and thoroughness.",
    "upgrade": "* Normal: I don't know right now. * Executive: \"I want to give you exact numbers, so let me double-check with the team and confirm over email.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say aloud: \"Let me double-check the configuration files and confirm on Slack.\"",
    "exercise": "",
    "takeaway": "Never guess under pressure—buy time gracefully to verify your facts."
  },
  {
    "id": "p14",
    "number": 14,
    "title": "We need to unblock...",
    "hindi": "हमें इस रुकावट / बाधा को तुरंत दूर करने की आवश्यकता है...",
    "whenToUse": "Use this when escalating a technical or administrative delay that is halting progress for developers, testers, or automated pipelines.",
    "example": "Scrum Meeting: \"We need to unblock the frontend team by getting the API gateway access cleared by today afternoon.\"",
    "tip": "Focusing on \"unblocking\" shifts the narrative from complaining about delays to driving proactive problem-solving.",
    "upgrade": "* Normal: The frontend team is sitting idle because access is not given. * Executive: \"We need to unblock the frontend developers so we can maintain our release momentum.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Practice saying: \"We need to unblock the QA team so they can begin performance testing.\"",
    "exercise": "",
    "takeaway": "Framing problems as \"blockers to clear\" mobilizes action across teams."
  },
  {
    "id": "p15",
    "number": 15,
    "title": "In light of...",
    "hindi": "इस नई स्थिति / जानकारी को ध्यान में रखते हुए...",
    "whenToUse": "Use this to introduce a change of plan, strategy shift, or re-prioritization based on new data or sudden developments.",
    "example": "Project Strategy Meeting: \"In light of the recent API deprecation notice from the vendor, we need to shift our sprint priority to migration.\"",
    "tip": "This phrase signals adaptable, executive-level thinking by connecting business decisions directly to real-world triggers.",
    "upgrade": "* Normal: Because the vendor changed the API, we have to change our code. * Executive: \"In light of the vendor's API updates, we are adjusting our Q3 roadmap.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"In light of the client's updated compliance requirements, let's review our data encryption policies.\"",
    "exercise": "",
    "takeaway": "Use \"In light of...\" to provide clear logic when pivoting project strategies."
  },
  {
    "id": "p16",
    "number": 16,
    "title": "Let's touch base on...",
    "hindi": "चलिए इस विषय पर जल्दी से संक्षिप्त चर्चा करते हैं।",
    "whenToUse": "Use this when scheduling a quick 1-on-1 check-in or catch-up with a colleague, lead, or manager regarding a specific topic.",
    "example": "1-on-1 Sync: \"Hi Ankit, let's touch base on the code review comments tomorrow morning around 11 AM.\"",
    "tip": "\"Touch base\" is a standard corporate classic. It sounds friendly, collaborative, and efficiency-focused.",
    "upgrade": "* Normal: Let's talk about the bug tomorrow. * Executive: \"Let's touch base tomorrow morning to review the open bug tickets.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say naturally: \"Let's touch base on the deployment checklist before the weekend.\"",
    "exercise": "",
    "takeaway": "Keep catch-ups structured by proposing quick \"touch base\" sessions."
  },
  {
    "id": "p17",
    "number": 17,
    "title": "To build on what [Name] said...",
    "hindi": "[नाम] की बात को आगे बढ़ाते हुए / उसमें कुछ और जोड़ते हुए...",
    "whenToUse": "Use this in group meetings to add valuable insights to a colleague's point without interrupting or derailing their contribution.",
    "example": "Architecture Review: \"To build on what Neha said about memory usage, we should also consider introducing Redis caching.\"",
    "tip": "Acknowledging peers before sharing your own point builds strong allies and positions you as a collaborative team player.",
    "upgrade": "* Normal: I want to say something more about what Neha said. * Executive: \"To build on what Neha highlighted, implementing caching will double our processing speed.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"To build on what Vikram pointed out, we should run a stress test on this cluster.\"",
    "exercise": "",
    "takeaway": "Elevate your meeting presence by actively validating and building upon peer contributions."
  },
  {
    "id": "p18",
    "number": 18,
    "title": "What is the key takeaway here?",
    "hindi": "यहाँ मुख्य निष्कर्ष या सीखने योग्य बात क्या है?",
    "whenToUse": "Use this after a complex technical post-mortem, long incident discussion, or strategy session to distill core insights.",
    "example": "Incident Post-Mortem Call: \"We discussed a lot of technical factors during this outage review. What is the key takeaway for our release process moving forward?\"",
    "tip": "Executions focus on outcomes, not noise. Asking for the \"key takeaway\" brings clarity and structure to chaotic meetings.",
    "upgrade": "* Normal: So what should we do now after all this big discussion? * Executive: \"What is the key takeaway we should document for the engineering team?\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"What is the key takeaway from this client feedback?\"",
    "exercise": "",
    "takeaway": "Cut through technical noise by driving discussions toward actionable key takeaways."
  },
  {
    "id": "p19",
    "number": 19,
    "title": "I'll take ownership of...",
    "hindi": "मैं इस काम/जिम्मेदारी की पूरी जवाबदेही लेता हूँ...",
    "whenToUse": "Use this when volunteering to lead a critical deliverable, fix a high-priority bug, or coordinate a cross-functional initiative.",
    "example": "Team Huddle: \"Don't worry about the cloud setup delay. I'll take ownership of coordinating with the AWS admin team today.\"",
    "tip": "Taking explicit ownership is the single most attractive quality managers look for when promoting senior engineers and leads.",
    "upgrade": "* Normal: I can do this task if nobody else wants to do it. * Executive: \"I'll take ownership of standardizing our API documentation across all microservices.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud with confidence: \"I'll take ownership of the performance benchmarking for this sprint.\"",
    "exercise": "",
    "takeaway": "Stepping up to take ownership builds immediate leadership credibility."
  },
  {
    "id": "p20",
    "number": 20,
    "title": "Let's streamline this process.",
    "hindi": "चलिए इस प्रक्रिया को और अधिक सरल, कुशल और तेज़ बनाते हैं।",
    "whenToUse": "Use this when recommending ways to eliminate manual steps, reduce redundant approvals, or automate manual workflows.",
    "example": "Process Improvement Sync: \"Our deployment approval takes three days. Let's streamline this process using automated CI/CD pipeline checks.\"",
    "tip": "Using \"streamline\" frames you as an efficiency-minded engineer focused on productivity and ROI.",
    "upgrade": "* Normal: We should remove these extra unnecessary steps in work. * Executive: \"Let's streamline this process to cut our deployment cycle time in half.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"Let's streamline this onboarding process for our new developers.\"",
    "exercise": "",
    "takeaway": "Focus on streamlining workflows to show high-value operational leadership."
  },
  {
    "id": "p21",
    "number": 21,
    "title": "Let's align on the priorities.",
    "hindi": "चलिए प्राथमिकताओं पर सहमति बना लेते हैं।",
    "whenToUse": "Use this at the beginning of a sprint, project phase, or week to ensure everyone is focused on the most critical tasks first.",
    "example": "Sprint Kickoff Meeting: \"Before we assign Jira tickets, let's align on the priorities for this release cycle.\"",
    "tip": "This phrase signals strong coordination skills. It prevents team members from working in isolation on low-impact tasks.",
    "upgrade": "* Normal: Let's discuss what work to do first. * Executive: \"Let's align on the top priorities to ensure we meet our client deadline.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud 3 times: \"Let's align on the priorities before starting development.\"",
    "exercise": "",
    "takeaway": "Clear prioritization prevents wasted effort and keeps the team synchronized."
  },
  {
    "id": "p22",
    "number": 22,
    "title": "I'd like to highlight a potential risk.",
    "hindi": "मैं एक संभावित जोखिम की ओर ध्यान आकर्षित करना चाहता हूँ...",
    "whenToUse": "Use this when you spot a security vulnerability, performance bottleneck, or dependency issue early in the project lifecycle.",
    "example": "Architecture Review: \"I'd like to highlight a potential risk regarding third-party API rate limits during peak hours.\"",
    "tip": "Managers rely on engineers who spot risks before they become production incidents. It positions you as a proactive protector of the product.",
    "upgrade": "* Normal: There can be a problem later with this code. * Executive: \"I'd like to highlight a potential risk with our current data storage strategy.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with a steady, alert tone: \"I'd like to highlight a potential risk in our deployment pipeline.\"",
    "exercise": "",
    "takeaway": "Flagging risks early prevents costly firefighting later."
  },
  {
    "id": "p23",
    "number": 23,
    "title": "Could you walk me through...",
    "hindi": "क्या आप मुझे इस प्रक्रिया / कोड को विस्तार से समझा सकते हैं?",
    "whenToUse": "Use this when asking a peer or senior engineer to explain a complex workflow, architecture diagram, or piece of legacy code.",
    "example": "Knowledge Transfer (KT) Session: \"Could you walk me through the user authentication logic in this module?\"",
    "tip": "\"Walk me through\" sounds far more professional than \"explain to me\" or \"tell me about.\" It requests a structured step-by-step breakdown.",
    "upgrade": "* Normal: Explain this complex code to me. * Executive: \"Could you walk me through the system integration steps?\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say naturally: \"Could you walk me through the failure recovery process?\"",
    "exercise": "",
    "takeaway": "Asking for a structured walkthrough accelerates learning without disrupting workflow."
  },
  {
    "id": "p24",
    "number": 24,
    "title": "We are on track to...",
    "hindi": "हम सही दिशा और समय पर काम कर रहे हैं...",
    "whenToUse": "Use this in status updates when development is progressing according to schedule and milestones are being met.",
    "example": "Client Project Sync: \"We are on track to deliver the beta build by Friday afternoon.\"",
    "tip": "Giving crisp status assurances reassures managers and stakeholders that project health is green.",
    "upgrade": "* Normal: Work is going fine and will finish on time. * Executive: \"We are on track to complete user testing by the end of the sprint.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say aloud with confidence: \"We are on track to hit our deployment targets for Q3.\"",
    "exercise": "",
    "takeaway": "Clear, confident progress indicators reassure leadership."
  },
  {
    "id": "p25",
    "number": 25,
    "title": "I need to call out a dependency.",
    "hindi": "मुझे एक मुख्य निर्भरता (डिपेंडेंसी) की ओर ध्यान दिलाना है...",
    "whenToUse": "Use this when your task cannot proceed until another team or system delivers their part.",
    "example": "Scrum Huddle: \"I need to call out a dependency on the database team for schema updates before I can complete the backend API.\"",
    "tip": "\"Calling out dependencies\" early protects you from taking blame for delays caused by external teams.",
    "upgrade": "* Normal: I am waiting for the DB team to give access. * Executive: \"I need to call out a critical dependency on the infrastructure team for server access.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say firmly: \"I need to call out a dependency on the UI designs for this screen.\"",
    "exercise": "",
    "takeaway": "Highlight external dependencies to manage delivery expectations transparently."
  },
  {
    "id": "p26",
    "number": 26,
    "title": "Let's pivot our focus to...",
    "hindi": "चलिए अब अपना पूरा ध्यान इस नए काम पर लगाते हैं...",
    "whenToUse": "Use this when project goals change mid-stream due to shifting business demands or urgent production issues.",
    "example": "Team Meeting: \"Now that the emergency hotfix is deployed, let me pivot our focus back to the core feature release.\"",
    "tip": "\"Pivot\" is a staple executive word. It shows agility and adaptability in high-pressure corporate environments.",
    "upgrade": "* Normal: Stop doing that work and start doing this new work. * Executive: \"Let me pivot our focus to addressing high-priority customer feedback.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"Let's pivot our focus to performance optimization for this sprint.\"",
    "exercise": "",
    "takeaway": "Use \"pivot\" to signal smooth shifts in strategic focus."
  },
  {
    "id": "p27",
    "number": 27,
    "title": "To recap our discussion...",
    "hindi": "हमारी बातचीत का संक्षेप में पुनरावलोकन करने के लिए...",
    "whenToUse": "Use this at the end of a long meeting or in a follow-up email to summarize main points and action items clearly.",
    "example": "Meeting Wrap-Up: \"To recap our discussion, Ankit will update the documentation, and I will handle the deployment.\"",
    "tip": "Summarizing key decisions prevents post-meeting ambiguity and ensures everyone leaves with clear action items.",
    "upgrade": "* Normal: So in conclusion, what did we decide today? * Executive: \"To recap our discussion, we have agreed on Option A for our database architecture.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say smoothly: \"To recap our discussion, I will send out the updated sprint plan by 4 PM.\"",
    "exercise": "",
    "takeaway": "Always close complex conversations with a clear recap."
  },
  {
    "id": "p28",
    "number": 28,
    "title": "What are the key trade-offs?",
    "hindi": "इसमें क्या-क्या मुख्य समझौते या फायदे-नुकसान हैं?",
    "whenToUse": "Use this when evaluating multiple technical designs, framework options, or architectural decisions.",
    "example": "Tech Stack Evaluation: \"Both databases look promising. What are the key trade-offs between performance and maintenance costs?\"",
    "tip": "Engineering is all about trade-offs. Asking about trade-offs shows that you evaluate solutions pragmatically rather than emotionally.",
    "upgrade": "* Normal: What are the pros and cons of this code? * Executive: \"What are the key trade-offs between speed of execution and implementation complexity?\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"What are the key trade-offs if we choose a microservice pattern here?\"",
    "exercise": "",
    "takeaway": "Focus on trade-offs to demonstrate engineering maturity."
  },
  {
    "id": "p29",
    "number": 29,
    "title": "I'll keep you posted on...",
    "hindi": "मैं आपको इस मामले में समय-समय पर अपडेट देता रहूँगा/रहूँगी।",
    "whenToUse": "Use this to reassure a stakeholder or manager that you will provide regular progress updates as an issue resolves.",
    "example": "Incident Escalation Channel: \"We are currently investigating the server downtime. I'll keep you posted on our findings as we analyze the logs.\"",
    "tip": "Keeps managers calm during high-severity incidents because they know they won't have to constantly chase you for updates.",
    "upgrade": "* Normal: I will give you updates later when I find out. * Executive: \"I'll keep you posted on the progress of our system recovery efforts.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say with a calm tone: \"I'll keep you posted on the test execution results.\"",
    "exercise": "",
    "takeaway": "Reassure stakeholders by promising continuous communication."
  },
  {
    "id": "p30",
    "number": 30,
    "title": "Let's streamline our communication.",
    "hindi": "चलिए हमारी बातचीत और अपडेट देने के तरीके को और बेहतर और व्यवस्थित बनाते हैं।",
    "whenToUse": "Use this when communication across Slack channels, emails, and meetings is becoming chaotic, scattered, or redundant.",
    "example": "Retrospective Meeting: \"Instead of using multiple Slack channels for single bug updates, let's streamline our communication through Jira tickets.\"",
    "tip": "Operational excellence requires efficient communication channels. Suggesting ways to streamline communication marks you as leadership material.",
    "upgrade": "* Normal: We are talking in too many places and confusing everyone. * Executive: \"Let's streamline our communication to keep all stakeholders clearly informed.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"Let's streamline our communication around release updates.\"",
    "exercise": "",
    "takeaway": "Driving clear communication structures saves time and reduces friction."
  },
  {
    "id": "p31",
    "number": 31,
    "title": "From a strategic perspective...",
    "hindi": "रणनीतिक दृष्टिकोण से देखा जाए तो...",
    "whenToUse": "Use this when you want to elevate a technical conversation to focus on long-term business goals, scalability, or high-level organizational impact.",
    "example": "Architecture Strategy Call: \"From a strategic perspective, investing in an automated testing framework now will reduce our regression testing cycle from three weeks to two days.\"",
    "tip": "This phrase signals that you don't just write code; you understand how engineering decisions drive core business performance.",
    "upgrade": "* Normal: If we do automation, it will save time later. * Executive: \"From a strategic perspective, building an automated pipeline accelerates our time-to-market.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud 3 times: \"From a strategic perspective, adopting microservices gives us better operational agility.\"",
    "exercise": "",
    "takeaway": "Frame technical choices around strategic business value to gain executive backing."
  },
  {
    "id": "p32",
    "number": 32,
    "title": "To optimize for long-term scalability...",
    "hindi": "लंबी अवधि की स्केलेबिलिटी और विस्तार को ध्यान में रखते हुए...",
    "whenToUse": "Use this when advocating for clean code, infrastructure upgrades, or architectural refactoring that prevents system bottlenecks as traffic grows.",
    "example": "System Design Discussion: \"To optimize for long-term scalability, we should decouple the payment processing engine from the core monolith.\"",
    "tip": "It justifies spending extra effort upfront by connecting technical debt reduction directly to future capacity and stability.",
    "upgrade": "* Normal: We need to rewrite this code so it doesn't crash when users increase. * Executive: \"To optimize for long-term scalability, we recommend refactoring the data access layer.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud with steady conviction: \"To optimize for long-term scalability, let's migrate our logging pipeline to ELK stack.\"",
    "exercise": "",
    "takeaway": "Position technical redesigns as essential investments in system growth."
  },
  {
    "id": "p33",
    "number": 33,
    "title": "The overarching objective is to...",
    "hindi": "हमारा मुख्य और समग्र उद्देश्य यह है कि...",
    "whenToUse": "Use this to bring a derailed or overly detailed meeting back to the primary business outcome everyone is trying to achieve.",
    "example": "Project Alignment Sync: \"While those edge cases are important, the overarching objective is to launch the mobile gateway before Q4.\"",
    "tip": "Leaders cut through tactical noise by consistently anchoring discussions back to the main business objective.",
    "upgrade": "* Normal: Remember what main thing we are trying to do here. * Executive: \"The overarching objective is to improve user retention by reducing page load times.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"The overarching objective is to streamline the client onboarding experience.\"",
    "exercise": "",
    "takeaway": "Keep teams aligned by continually highlighting the overarching objective."
  },
  {
    "id": "p34",
    "number": 34,
    "title": "We need to mitigate the risk of...",
    "hindi": "हमें इस खतरे / जोखिम को कम करने की आवश्यकता है...",
    "whenToUse": "Use this when proposing defensive engineering measures, fallback options, or security patches to protect against potential failures.",
    "example": "Risk Assessment Meeting: \"We need to mitigate the risk of data loss during the cloud migration by setting up real-time database replication.\"",
    "tip": "\"Mitigate\" is a powerful executive word. It shows risk awareness and structured problem-solving capability.",
    "upgrade": "* Normal: We should be careful so the database doesn't crash. * Executive: \"We need to mitigate the risk of database failover during peak traffic hours.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"We need to mitigate the risk of API throttling by implementing request caching.\"",
    "exercise": "",
    "takeaway": "Pair every identified risk with a concrete mitigation action."
  },
  {
    "id": "p35",
    "number": 35,
    "title": "Let's look at this through the lens of...",
    "hindi": "चलिए इस बात को इस दृष्टिकोण / नज़रिए से देखते हैं...",
    "whenToUse": "Use this to encourage stakeholders or developers to evaluate a feature from a specific perspective, such as user experience, security, or cost.",
    "example": "Product Review Session: \"Let's look at this through the lens of an enterprise client who manages over 10,000 active user seats.\"",
    "tip": "Demonstrates high emotional intelligence and multi-stakeholder perspective-taking during complex decision-making.",
    "upgrade": "* Normal: Think about what the customer wants here. * Executive: \"Let's look at this through the lens of total cost of ownership for the customer.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"Let's look at this through the lens of developer productivity.\"",
    "exercise": "",
    "takeaway": "Shift meeting perspectives to evaluate choices holistically."
  },
  {
    "id": "p36",
    "number": 36,
    "title": "This aligns directly with our goal to...",
    "hindi": "यह बात सीधे तौर पर हमारे इस लक्ष्य से मेल खाती है...",
    "whenToUse": "Use this when pitching a new technical initiative, tool adoption, or process change to senior leadership or directors.",
    "example": "Proposal Pitch: \"Implementing containerized deployments aligns directly with our goal to achieve zero-downtime releases.\"",
    "tip": "Executions rarely approve requests that feel isolated. Tying your engineering ask directly to company goals guarantees buy-in.",
    "upgrade": "* Normal: This new software will help us do fast releases. * Executive: \"This tool chain aligns directly with our enterprise goal of operational efficiency.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud with confidence: \"This architecture aligns directly with our goal to enhance system availability.\"",
    "exercise": "",
    "takeaway": "Connect technical requests to strategic organizational goals."
  },
  {
    "id": "p37",
    "number": 37,
    "title": "What is the business impact if...?",
    "hindi": "अगर ऐसा हुआ तो व्यवसाय (बिजनेस) पर इसका क्या असर पड़ेगा?",
    "whenToUse": "Use this when evaluating bug severity, technical outage consequences, or scope delay risks to prioritize fixes logically.",
    "example": "Triage Call: \"Before we pull resources off the sprint, what is the business impact if this minor display issue isn't fixed until next week?\"",
    "tip": "Prevents engineering teams from panicking over minor bugs by grounding prioritization in true financial and operational impact.",
    "upgrade": "* Normal: Is this bug really bad for the business or can we wait? * Executive: \"What is the business impact if we defer this patch to the next release window?\"",
    "confidence": "🔴 Executive",
    "speaking": "Say firmly: \"What is the business impact if the API gateway goes down for 15 minutes?\"",
    "exercise": "",
    "takeaway": "Prioritize technical efforts based on measurable business impact."
  },
  {
    "id": "p38",
    "number": 38,
    "title": "To provide a high-level overview...",
    "hindi": "एक मुख्य और ऊपर-ऊपर का ब्यौरा देने के लिए...",
    "whenToUse": "Use this at the start of a project update to senior leaders, directors, or clients who don't need line-by-line technical details.",
    "example": "Executive Steering Committee Sync: \"To provide a high-level overview, Phase 1 of the ERP integration is 80% complete, and testing begins Monday.\"",
    "tip": "Executives operate at 30,000 feet. Starting with a concise high-level summary respects their time and focus.",
    "upgrade": "* Normal: I will give you a short summary of everything we did. * Executive: \"To provide a high-level overview, all major milestones for Q2 remain on schedule.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say clearly: \"To provide a high-level overview, our cloud security posture has improved by 40%.\"",
    "exercise": "",
    "takeaway": "Lead with high-level summaries when communicating with executive leadership."
  },
  {
    "id": "p39",
    "number": 39,
    "title": "Let's validate these assumptions.",
    "hindi": "चलिए पहले इन अनुमानों/मान्यताओं की सार्थकता और सच्चाई जाँच लेते हैं।",
    "whenToUse": "Use this when a project plan or technical architecture is relying on unverified data, vendor claims, or estimated user load figures.",
    "example": "Discovery Session: \"Before committing to this throughput requirement, let's validate these assumptions with load testing.\"",
    "tip": "Protects the team from building entire systems on flawed assumptions. It highlights disciplined engineering practices.",
    "upgrade": "* Normal: We are just guessing right now, we need real proof. * Executive: \"Let's validate these bandwidth assumptions against production telemetry.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"Let's validate these performance assumptions before finalizing the budget.\"",
    "exercise": "",
    "takeaway": "Test assumptions against real-world data before locking down technical commitments."
  },
  {
    "id": "p40",
    "number": 40,
    "title": "We need to drive consensus on...",
    "hindi": "हमें इस मुद्दे पर सबकी आम सहमति और एकराय बनाने की जरूरत है...",
    "whenToUse": "Use this when cross-functional teams (e.g., DevOps, Security, Product, QA) hold conflicting views on a major decision.",
    "example": "Cross-Functional Leadership Sync: \"We need to drive consensus on the data retention policy before we release the feature globally.\"",
    "tip": "Leadership is the ability to align conflicting viewpoints. Driving consensus shows you are ready to manage multi-team initiatives.",
    "upgrade": "* Normal: Everyone is arguing, so we need to make everyone agree. * Executive: \"We need to drive consensus on our deployment standards across all product squads.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"We need to drive consensus on our branching strategy across all engineering teams.\"",
    "exercise": "",
    "takeaway": "Actively facilitate consensus to break deadlocks and maintain execution velocity."
  },
  {
    "id": "p41",
    "number": 41,
    "title": "Let's look at the return on investment (ROI).",
    "hindi": "चलिए इससे होने वाले लाभ और लागत के अनुपात (ROI) को देखते हैं।",
    "whenToUse": "Use this when pitching new software licenses, hardware upgrades, cloud migration plans, or process automation tools to financial stakeholders or directors.",
    "example": "Budget Allocation Meeting: \"Before we approve the license cost for this enterprise logging tool, let's look at the return on investment in terms of reduced incident resolution time.\"",
    "tip": "Engineers talk about features; leaders talk about ROI. Framing technical expenses around financial or efficiency gains makes budget approvals much easier.",
    "upgrade": "* Normal: This tool is expensive, but it saves time. * Executive: \"We need to analyze the return on investment before finalizing this tool procurement.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud 3 times: \"Let's look at the return on investment before migrating our existing data warehouse.\"",
    "exercise": "",
    "takeaway": "Justify technical expenditures by demonstrating clear operational or financial ROI."
  },
  {
    "id": "p42",
    "number": 42,
    "title": "To optimize our resource allocation...",
    "hindi": "हमारे संसाधनों (टीम और समय) का सही और कुशल उपयोग करने के लिए...",
    "whenToUse": "Use this when shifting developers between sprint tasks, balancing workloads, or reassigning engineers to higher-priority items.",
    "example": "Resource Planning Sync: \"To optimize our resource allocation, we are reassigning two senior developers from technical debt cleanup to the core payment engine delivery.\"",
    "tip": "This phrase signals strong operational control. It shows you manage developer time and bandwidth like strategic assets.",
    "upgrade": "* Normal: We are moving developers to work on the urgent task. * Executive: \"To optimize our resource allocation, we are focusing engineering efforts on high-impact deliverables.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud with steady authority: \"To optimize our resource allocation, let's review our sprint commitments for next quarter.\"",
    "exercise": "",
    "takeaway": "Frame team reassignments around resource optimization and strategic focus."
  },
  {
    "id": "p43",
    "number": 43,
    "title": "We need to establish clear accountability.",
    "hindi": "हमें जिम्मेदारी और जवाबदेही तय करने की आवश्यकता है...",
    "whenToUse": "Use this during cross-functional project kickoffs or incident reviews when roles are ambiguous and ownership is scattered.",
    "example": "Incident Post-Mortem: \"To prevent miscommunication during production outages, we need to establish clear accountability for release validation.\"",
    "tip": "\"Accountability\" shifts focus from placing personal blame to building clear structural ownership.",
    "upgrade": "* Normal: Everyone is confused about who should do this work. * Executive: \"We need to establish clear accountability across all delivery modules.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say firmly: \"We need to establish clear accountability for database security maintenance.\"",
    "exercise": "",
    "takeaway": "Define explicit accountability to eliminate operational gaps across teams."
  },
  {
    "id": "p44",
    "number": 44,
    "title": "This is a key differentiator for us.",
    "hindi": "यह हमारी सबसे बड़ी खासियत/अलग पहचान है जो हमें दूसरों से बेहतर बनाती है।",
    "whenToUse": "Use this when discussing a feature, architecture pattern, or automated capability that gives your product a distinct advantage over competitors or alternatives.",
    "example": "Product Strategy Review: \"Our real-time sub-second query latency is a key differentiator for us in the market.\"",
    "tip": "Shows that you understand product-market positioning and value unique engineering achievements that drive market success.",
    "upgrade": "* Normal: Our application speed is much better than rival applications. * Executive: \"Our low-latency processing pipeline is a key differentiator for our platform.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"Our end-to-end data encryption strategy is a key differentiator for our enterprise solution.\"",
    "exercise": "",
    "takeaway": "Highlight core technical strengths that give your product a competitive edge."
  },
  {
    "id": "p45",
    "number": 45,
    "title": "Let's establish a baseline performance.",
    "hindi": "चलिए पहले एक शुरुआती मानक/मापदंड (बेसलाइन) तय कर लेते हैं।",
    "whenToUse": "Use this before initiating any refactoring, optimization, or cloud migration project, so you have clear metrics to prove improvement later.",
    "example": "Performance Optimization Kickoff: \"Before we rewrite the database queries, let's establish a baseline performance metric under normal peak load.\"",
    "tip": "Without a baseline, you cannot quantify improvement. Demonstrating baseline measurement marks disciplined technical execution.",
    "upgrade": "* Normal: First let's check current speed before changing code. * Executive: \"Let's establish a baseline performance score before applying code refactoring.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"Let's establish a baseline performance for server response times before scaling up.\"",
    "exercise": "",
    "takeaway": "Always capture baseline metrics before attempting performance optimization."
  },
  {
    "id": "p46",
    "number": 46,
    "title": "We need to take a holistic approach.",
    "hindi": "हमें इस समस्या को संपूर्ण और व्यापक दृष्टिकोण से देखने की जरूरत है।",
    "whenToUse": "Use this when team members focus narrowly on a localized fix while ignoring system-wide impacts, user experience, or operational overhead.",
    "example": "Solution Architecture Review: \"Rather than patching individual API endpoints, we need to take a holistic approach to our API authentication design.\"",
    "tip": "\"Holistic\" is a classic executive phrase. It highlights big-picture thinking over band-aid, localized fixes.",
    "upgrade": "* Normal: Don't just fix small code, look at the full application problem. * Executive: \"We need to take a holistic approach to our cloud security framework.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"We need to take a holistic approach to customer data privacy.\"",
    "exercise": "",
    "takeaway": "Promote holistic system evaluation over isolated, tactical quick fixes."
  },
  {
    "id": "p47",
    "number": 47,
    "title": "To future-proof our platform...",
    "hindi": "अपने प्लेटफॉर्म को भविष्य की जरूरतों और तकनीकों के अनुकूल सुरक्षित बनाने के लिए...",
    "whenToUse": "Use this when recommending architectural upgrades, framework shifts, or modular designs that will handle future business needs without breaking.",
    "example": "Tech Stack Evaluation: \"To future-proof our platform, we should adopt OpenAPI standards for all microservice integrations.\"",
    "tip": "This phrase positions maintenance and design efforts as valuable investments in long-term platform resilience.",
    "upgrade": "* Normal: We should use modern tools so our application doesn't get outdated. * Executive: \"To future-proof our platform, we are implementing cloud-native container orchestration.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with confidence: \"To future-proof our platform, let's design these APIs for multi-region deployment.\"",
    "exercise": "",
    "takeaway": "Design systems with future flexibility in mind to extend technical architecture lifespan."
  },
  {
    "id": "p48",
    "number": 48,
    "title": "What are the core metrics driving this decision?",
    "hindi": "इस फैसले के पीछे मुख्य आंकड़े/मापदंड (मीट्रिक्स) क्या हैं?",
    "whenToUse": "Use this during strategic discussions when opinions or gut feelings are driving choices instead of empirical performance data or business analytics.",
    "example": "Architecture Decision Board: \"Before we switch our primary cloud vendor, what are the core metrics driving this decision?\"",
    "tip": "Asks for data-backed rationale politely. It challenges subjective assumptions and steers calls toward objective facts.",
    "upgrade": "* Normal: Why are we deciding this without showing proof or numbers? * Executive: \"What are the core metrics driving this architectural decision?\"",
    "confidence": "🔴 Executive",
    "speaking": "Say calmly and clearly: \"What are the core metrics driving this database migration proposal?\"",
    "exercise": "",
    "takeaway": "Ensure critical architectural and strategic decisions are grounded in objective metrics."
  },
  {
    "id": "p49",
    "number": 49,
    "title": "Let's focus on high-impact, low-effort wins.",
    "hindi": "चलिए उन कामों पर ध्यान लगाते हैं जिनमें कम समय और मेहनत में सबसे बड़ा फायदा मिले (लो-हैंगिंग फ्रूट)।",
    "whenToUse": "Use this during backlog refinement or release planning when time is limited and you need immediate, measurable progress.",
    "example": "Sprint Planning Call: \"To build release momentum this week, let's focus on high-impact, low-effort wins first.\"",
    "tip": "Prioritizing quick wins early builds trust and boosts morale while buying time for larger technical initiatives.",
    "upgrade": "* Normal: Let's do the easy and useful tasks first. * Executive: \"Let's focus on high-impact, low-effort wins to accelerate our release cycle.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"Let's focus on high-impact, low-effort wins to optimize pipeline speed.\"",
    "exercise": "",
    "takeaway": "Deliver quick, high-visibility wins to build team confidence and stakeholder trust."
  },
  {
    "id": "p50",
    "number": 50,
    "title": "I will ensure operational continuity.",
    "hindi": "मैं यह सुनिश्चित करूँगा/करूँगी कि काम बिना किसी रुकावट के लगातार चलता रहे।",
    "whenToUse": "Use this when managing migrations, infrastructure updates, or shift handovers where systems must maintain uptime without disrupting business operations.",
    "example": "Release Readiness Call: \"During the database schema migration tonight, I will ensure operational continuity for our core payment API.\"",
    "tip": "This phrase reassures stakeholders that technical transitions will be seamless, transparent, and low-risk.",
    "upgrade": "* Normal: I will make sure the system doesn't crash during deployment. * Executive: \"I will ensure operational continuity throughout the server maintenance window.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say firmly: \"I will ensure operational continuity during the cloud platform upgrade.\"",
    "exercise": "",
    "takeaway": "Reassure leadership by emphasizing seamless operational continuity during system transitions."
  },
  {
    "id": "p51",
    "number": 51,
    "title": "To kick things off...",
    "hindi": "बैठक या चर्चा की शुरुआत करने के लिए...",
    "whenToUse": "Use this to smoothly open a daily standup, sprint refinement, or project meeting and set an energetic, focused tone.",
    "example": "Sprint Refinement Meeting: \"To kick things off, let's quickly review the high-priority backlog items for Sprint 24.\"",
    "tip": "Sets a clean, purposeful tone right from the first minute, helping you take command of the room naturally.",
    "upgrade": "* Normal: Let's start the meeting now. * Executive: \"To kick things off, let's review our agenda and key decision points for today.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Read aloud 3 times: \"To kick things off, let's look at the deployment progress.\"",
    "exercise": "",
    "takeaway": "Use \"To kick things off\" to open meetings with clarity and purpose."
  },
  {
    "id": "p52",
    "number": 52,
    "title": "My updates for today are...",
    "hindi": "आज के लिए मेरे अद्यतन (अपडेट्स) इस प्रकार हैं...",
    "whenToUse": "Use this in standups to introduce your daily progress, upcoming focus, and blockers in a clear, structured manner.",
    "example": "Daily Scrum Standup: \"My updates for today are: I completed the payment gateway integration yesterday, and my main focus today is writing unit tests.\"",
    "tip": "Structures your status report crisp and fast, keeping standups under two minutes per speaker.",
    "upgrade": "* Normal: Today I did this work and tomorrow I will do that work. * Executive: \"My updates for today are centered on completing our security compliance review.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say aloud: \"My updates for today are focused on resolving open PR review comments.\"",
    "exercise": "",
    "takeaway": "Structure your daily standup updates to highlight progress and focus clearly."
  },
  {
    "id": "p53",
    "number": 53,
    "title": "I am currently blocked by...",
    "hindi": "मुझे इस कारण से आगे काम करने में बाधा आ रही है...",
    "whenToUse": "Use this during standups to explicitly highlight technical or administrative hurdles halting your deliverable.",
    "example": "Daily Standup: \"I am currently blocked by pending AWS credentials from the infrastructure team.\"",
    "tip": "Calling out blockers in a clear, neutral manner gives your manager a direct target to clear for you.",
    "upgrade": "* Normal: I am stuck because I didn't get AWS access. * Executive: \"I am currently blocked by access permissions for the staging environment.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say firmly: \"I am currently blocked by third-party API rate limit restrictions.\"",
    "exercise": "",
    "takeaway": "State your blockers directly so your team can clear them immediately."
  },
  {
    "id": "p54",
    "number": 54,
    "title": "Let's stick to the agenda.",
    "hindi": "चलिए हम तय किए गए विषयों (एजेंडा) तक ही सीमित रहते हैं।",
    "whenToUse": "Use this as a meeting lead or facilitator when discussions drift off-topic into unrelated tangents.",
    "example": "Design Review Session: \"That's a valid point about future features, but to respect everyone's time, let's stick to the agenda for today's release.\"",
    "tip": "Facilitating disciplined, on-time meetings demonstrates executive time-management maturity.",
    "upgrade": "* Normal: We are talking about unrelated things, stop doing that. * Executive: \"Let's stick to the agenda so we can cover all critical decision items.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say politely yet firmly: \"Let's stick to the agenda and cover our deployment checklist first.\"",
    "exercise": "",
    "takeaway": "Keep meetings tight and effective by steering discussions back to the agenda."
  },
  {
    "id": "p55",
    "number": 55,
    "title": "I'd like to hand it over to...",
    "hindi": "अब मैं आगे की बात रखने के लिए मंच [नाम] को सौंपना चाहता हूँ...",
    "whenToUse": "Use this when transitioning your presentation, update, or agenda topic to another speaker during a meeting.",
    "example": "Sprint Review Call: \"That covers the backend updates. I'd like to hand it over to Priya for the frontend demo.\"",
    "tip": "Creates seamless speaker handoffs, showing coordination and collaborative polish across presenters.",
    "upgrade": "* Normal: Now Priya will talk next. * Executive: \"I'd like to hand it over to Priya to walk us through the user testing metrics.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say smoothly: \"I'd like to hand it over to Rahul for the DevOps architecture update.\"",
    "exercise": "",
    "takeaway": "Execute smooth presenter transitions to project team cohesion."
  },
  {
    "id": "p56",
    "number": 56,
    "title": "To piggyback on that point...",
    "hindi": "उसी बात का समर्थन करते हुए / उसमें अपनी राय जोड़ते हुए...",
    "whenToUse": "Use this in brain-storming or planning sessions to expand upon an idea just shared by a colleague.",
    "example": "Product Brainstorming: \"To piggyback on that point about performance, we can also implement automated image compression.\"",
    "tip": "Shows active listening while adding valuable technical depth to ongoing peer ideas.",
    "upgrade": "* Normal: Adding to what he said, we can do this too. * Executive: \"To piggyback on that point, optimizing our database indexes will give us similar speed gains.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say aloud: \"To piggyback on that point, let's review our error logging strategy as well.\"",
    "exercise": "",
    "takeaway": "Build constructively on team ideas to foster collaborative momentum."
  },
  {
    "id": "p57",
    "number": 57,
    "title": "Can we pause for a quick sanity check?",
    "hindi": "क्या हम एक पल रुककर यह जाँच सकते हैं कि हम सही दिशा में जा रहे हैं?",
    "whenToUse": "Use this when a technical meeting is getting overly complicated or moving in a direction that might not make sense.",
    "example": "Architecture Brainstorming Call: \"Before we spend another hour designing this complex script, can we pause for a quick sanity check on whether we actually need custom logic here?\"",
    "tip": "Prevents over-engineering and saves hours of wasted effort by stepping back to check basic logic.",
    "upgrade": "* Normal: Wait, this solution sounds stupid and unnecessarily hard. * Executive: \"Can we pause for a quick sanity check before we commit to this architecture?\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with a calm voice: \"Can we pause for a quick sanity check on these capacity assumptions?\"",
    "exercise": "",
    "takeaway": "Interject with sanity checks to keep technical solutions simple and practical."
  },
  {
    "id": "p58",
    "number": 58,
    "title": "Let's capture this in the meeting notes.",
    "hindi": "चलिए इस बात को बैठक के विवरण (नोट्स) में दर्ज कर लेते हैं।",
    "whenToUse": "Use this when an important decision, key action item, or architectural consensus is reached during a call.",
    "example": "Client Sync Call: \"That's a critical requirement change. Let's capture this in the meeting notes and update the Confluence page.\"",
    "tip": "Ensures alignment and creates a paper trail, preventing \"he said, she said\" confusion later.",
    "upgrade": "* Normal: Write this down so we don't forget it. * Executive: \"Let's capture this in the meeting notes to maintain a clear record of our decision.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say clearly: \"Let's capture this action item in the meeting notes with a firm deadline.\"",
    "exercise": "",
    "takeaway": "Document key consensus points live to lock in accountability."
  },
  {
    "id": "p59",
    "number": 59,
    "title": "I want to be respectful of everyone's time.",
    "hindi": "मैं आप सभी के समय का सम्मान करना चाहता हूँ...",
    "whenToUse": "Use this as a polite way to wrap up a meeting when time is running out, or to skip non-critical topics.",
    "example": "Project Review: \"We have five minutes left, and I want to be respectful of everyone's time, so let's quickly table the remaining minor points.\"",
    "tip": "A trademark phrase of effective managers. It signals efficiency and professional courtesy.",
    "upgrade": "* Normal: Time is finishing up so let's end this call quickly. * Executive: \"I want to be respectful of everyone's time, so let's conclude with our top action item.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"I want to be respectful of everyone's time, so I'll send the rest of the updates over Slack.\"",
    "exercise": "",
    "takeaway": "Respect meeting end times to earn a reputation for professional discipline."
  },
  {
    "id": "p60",
    "number": 60,
    "title": "Who has the action item on this?",
    "hindi": "इस कार्य को पूरा करने की जिम्मेदारी (एक्शन आइटम) किसकी है?",
    "whenToUse": "Use this near the end of a meeting to assign clear personal responsibility for a newly agreed task.",
    "example": "Standup / Backlog Grooming: \"We agreed to set up the staging environment, but who has the action item on this?\"",
    "tip": "Prevents tasks from falling through the cracks where \"everyone is responsible, so no one is responsible.\"",
    "upgrade": "* Normal: Who is going to do this work now? * Executive: \"Who has the action item on configuring the firewall rules?\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say directly: \"Who has the action item on following up with the security vendor?\"",
    "exercise": "",
    "takeaway": "Never leave a decision without assigning a specific owner to the action item. Whenever you are ready to proceed to Phrases 61–70 of"
  },
  {
    "id": "p61",
    "number": 61,
    "title": "Let's table this discussion for now.",
    "hindi": "चलिए इस चर्चा को अभी के लिए रोकते हैं और बाद में करेंगे।",
    "whenToUse": "Use this when a meeting topic is taking too long, lacks necessary data, or isn't relevant to the current session's primary goal.",
    "example": "Sprint Planning Call: \"Since we don't have the third-party API specs yet, let's table this discussion for now and revisit it in Thursday's sync.\"",
    "tip": "Tabling conversations prevents meetings from going off the rails while showing respect for everyone's schedule.",
    "upgrade": "* Normal: Stop talking about this point right now. * Executive: \"Let's table this discussion for now until we gather complete requirements.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Read aloud 3 times: \"Let's table this discussion for now and focus on our deployment blockers.\"",
    "exercise": "",
    "takeaway": "Defer incomplete topics gracefully to maintain meeting velocity."
  },
  {
    "id": "p62",
    "number": 62,
    "title": "I'd like to open the floor for questions.",
    "hindi": "अब मैं सभी के प्रश्नों और सुझावों के लिए मंच खोलना चाहता हूँ...",
    "whenToUse": "Use this near the end of a presentation, demo, or update call to invite feedback and audience engagement.",
    "example": "Architecture Presentation: \"That concludes our proposed cloud framework design. I'd like to open the floor for questions or feedback.\"",
    "tip": "Inviting questions demonstrates confidence in your preparation and builds a collaborative presentation environment.",
    "upgrade": "* Normal: Anyone has any questions to ask me? * Executive: \"I'd like to open the floor for any questions or technical clarifications.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say smoothly: \"I'd like to open the floor for any architectural concerns from the security team.\"",
    "exercise": "",
    "takeaway": "Transition smoothly into Q&A sessions to encourage stakeholder engagement."
  },
  {
    "id": "p63",
    "number": 63,
    "title": "To build on what [Name] just shared...",
    "hindi": "[नाम] ने जो अभी साझा किया, उसी बात को आगे बढ़ाते हुए...",
    "whenToUse": "Use this to add supplementary technical context, edge cases, or strategic benefits to a peer's input without interrupting them.",
    "example": "Technical Design Session: \"To build on what Amit just shared about server load, adding a CDN layer will also cut our bandwidth costs significantly.\"",
    "tip": "This phrase shows active listening, validates team members, and builds strong peer alignment.",
    "upgrade": "* Normal: Adding one more point to Amit's statement. * Executive: \"To build on what Amit highlighted, this approach also simplifies our disaster recovery process.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"To build on what Sneha just shared, let's also evaluate memory overhead.\"",
    "exercise": "",
    "takeaway": "Acknowledge peer contributions to foster strong cross-team collaboration."
  },
  {
    "id": "p64",
    "number": 64,
    "title": "Can we unpack that a bit more?",
    "hindi": "क्या हम इस बात को थोड़ा और गहराई से समझ सकते हैं?",
    "whenToUse": "Use this when someone presents a broad, vague, or complex statement and you need them to break it down into details.",
    "example": "Product Refinement Call: \"You mentioned that performance drops during peak hours—can we unpack that a bit more to understand which specific service lags?\"",
    "tip": "\"Unpack\" is an executive-level prompt for detail that sounds far more inviting and analytical than \"Explain what you mean.\"",
    "upgrade": "* Normal: Tell me more details about what you said. * Executive: \"That's a key observation—can we unpack that a bit more?\"",
    "confidence": "🔴 Executive",
    "speaking": "Say curiously and calmly: \"Can we unpack that constraint a bit more before we decide on a timeline?\"",
    "exercise": "",
    "takeaway": "Prompt speakers to break complex statements into actionable insights."
  },
  {
    "id": "p65",
    "number": 65,
    "title": "Let's do a quick round-robin update.",
    "hindi": "चलिए एक-एक करके सभी से जल्दी से अपडेट लेते हैं।",
    "whenToUse": "Use this as a meeting host when you want every participant to share a quick 30-second update sequentially.",
    "example": "Standup Facilitation: \"We have 10 minutes left, so let's do a quick round-robin update on open bug tickets.\"",
    "tip": "Round-robin updates keep large meetings structured, fair, and fast-paced without letting any single person dominate.",
    "upgrade": "* Normal: Everyone tell your update one by one fast. * Executive: \"Let's do a quick round-robin update to ensure all modules are on track.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say aloud: \"Let's do a quick round-robin update starting with the backend team.\"",
    "exercise": "",
    "takeaway": "Facilitate efficient group check-ins with structured round-robin turns."
  },
  {
    "id": "p66",
    "number": 66,
    "title": "I'd like to circle back to...",
    "hindi": "मैं पहले बात किए गए इस मुद्दे पर दोबारा आना चाहता हूँ...",
    "whenToUse": "Use this to bring the meeting back to an unaddressed question, dropped topic, or key point raised earlier.",
    "example": "Sprint Retrospective: \"I'd like to circle back to the automated test coverage point that Rahul mentioned earlier.\"",
    "tip": "Demonstrates strong meeting attention and ensures important insights don't get lost in fast-moving calls.",
    "upgrade": "* Normal: Go back to what Rahul said before. * Executive: \"I'd like to circle back to our risk mitigation strategy for this release.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say smoothly: \"I'd like to circle back to the performance benchmarks we discussed earlier.\"",
    "exercise": "",
    "takeaway": "Revisit key points to ensure thorough decision-making."
  },
  {
    "id": "p67",
    "number": 67,
    "title": "What are the key trade-offs we are accepting?",
    "hindi": "हम यहाँ कौन-से मुख्य फायदे और नुकसान स्वीकार कर रहे हैं?",
    "whenToUse": "Use this during architecture design or technical decision meetings to bring conscious awareness to the downside of a chosen path.",
    "example": "System Design Review: \"If we choose NoSQL for rapid development, what are the key trade-offs we are accepting regarding complex query performance?\"",
    "tip": "Highlights senior-level engineering maturity by recognizing that no technical solution is without trade-offs.",
    "upgrade": "* Normal: What bad things will happen if we choose this option? * Executive: \"What are the key trade-offs we are accepting by choosing this deployment model?\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"What are the key trade-offs we are accepting in terms of maintenance costs?\"",
    "exercise": "",
    "takeaway": "Evaluate trade-offs explicitly before locking down technical choices."
  },
  {
    "id": "p68",
    "number": 68,
    "title": "Let's align on next steps.",
    "hindi": "चलिए आगे किए जाने वाले कामों (नेक्स्ट स्टेप्स) पर अपनी सहमति बना लेते हैं।",
    "whenToUse": "Use this during the final two minutes of a meeting to assign action items and close the session cleanly.",
    "example": "Client Sync: \"We have covered all topics today. Before we drop off, let's align on next steps and owners for each item.\"",
    "tip": "Meetings without clear next steps are wasted time. This phrase guarantees execution clarity.",
    "upgrade": "* Normal: Okay call is ending, what will everyone do now? * Executive: \"Let's align on next steps to ensure smooth execution over the weekend.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"Let's align on next steps and send out the meeting minutes by 3 PM.\"",
    "exercise": "",
    "takeaway": "Always end meetings by explicitly locking in next steps and owners."
  },
  {
    "id": "p69",
    "number": 69,
    "title": "I'm stepping in for [Name] today.",
    "hindi": "आज मैं [नाम] की जगह इस बैठक में शामिल हो रहा/रही हूँ।",
    "whenToUse": "Use this when attending a meeting on behalf of a colleague or lead who is on leave or tied up elsewhere.",
    "example": "Status Sync: \"Hi everyone, I'm stepping in for Ankur today as he is on leave. I will share the sprint updates on his behalf.\"",
    "tip": "Positions you as a reliable, adaptable professional trusted to represent team interests in high-level calls.",
    "upgrade": "* Normal: Ankur is absent today so I came to the meeting instead. * Executive: \"I'm stepping in for Ankur today to present our quarterly deliverables.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say naturally: \"I'm stepping in for Priya today to walk through our technical architecture.\"",
    "exercise": "",
    "takeaway": "Represent absent peers confidently to maintain project continuity."
  },
  {
    "id": "p70",
    "number": 70,
    "title": "Let's park this in the backlog.",
    "hindi": "चलिए इस विचार/काम को अभी के लिए बैकलॉग में रख देते हैं।",
    "whenToUse": "Use this during sprint grooming or planning when a feature idea is good but not urgent enough for the current release.",
    "example": "Backlog Refinement: \"That dark mode toggle is a great feature, but given our launch deadline, let's park this in the backlog for Q4.\"",
    "tip": "Validates good ideas without letting them derail critical short-term release goals.",
    "upgrade": "* Normal: Don't do this idea now, do it much later. * Executive: \"Let's park this feature enhancement in the backlog and focus on critical bugs.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say aloud: \"Let's park this refactoring task in the backlog until sprint 12.\"",
    "exercise": "",
    "takeaway": "Use the backlog to preserve good ideas while maintaining release focus."
  },
  {
    "id": "p71",
    "number": 71,
    "title": "I am writing to bring to your attention...",
    "hindi": "मैं आपका ध्यान इस ओर आकर्षित करने के लिए लिख रहा/रही हूँ...",
    "whenToUse": "Use this in formal emails to flag critical production bugs, security vulnerabilities, or project risks to senior management or stakeholders.",
    "example": "Email to Tech Lead & Manager: \"I am writing to bring to your attention a critical bottleneck in our payment gateway integration that is causing transaction timeouts.\"",
    "tip": "This sets a formal, serious, and respectful tone immediately, ensuring the email gets opened and prioritized by busy leaders.",
    "upgrade": "* Normal: I am emailing you to tell about a big problem in our code. * Executive: \"I am writing to bring to your attention a potential security compliance gap in our deployment pipeline.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Read aloud 3 times: \"I am writing to bring to your attention a performance degradation issue in our staging environment.\"",
    "exercise": "",
    "takeaway": "Use formal opening phrases to flag critical issues that demand immediate executive attention."
  },
  {
    "id": "p72",
    "number": 72,
    "title": "As per our previous discussion...",
    "hindi": "हमारी पिछली चर्चा के अनुसार...",
    "whenToUse": "Use this to open an email when following up on a commitment, action item, or agreement made during a meeting or call.",
    "example": "Follow-Up Email: \"As per our previous discussion, I have updated the database migration plan and attached the updated timeline below.\"",
    "tip": "Creates an immediate paper trail and anchors the written request back to a prior verbal consensus.",
    "upgrade": "* Normal: Like we talked about on the call before... * Executive: \"As per our previous discussion, attached is the revised architectural proposal for your review.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say smoothly: \"As per our previous discussion, I have scheduled the security review for Thursday morning.\"",
    "exercise": "",
    "takeaway": "Anchor written updates to previous discussions to maintain context and accountability."
  },
  {
    "id": "p73",
    "number": 73,
    "title": "Please find attached...",
    "hindi": "कृपया संलग्न (अटैच) की गई फाइल देखें...",
    "whenToUse": "Use this when attaching logs, design documents, architecture diagrams, or test reports to a formal email.",
    "example": "Email to Stakeholders: \"Please find attached the root-cause analysis (RCA) report for yesterday's database outage.\"",
    "tip": "Simple, crisp, and timeless standard. Always explicitly state what is attached so the recipient knows what to look for.",
    "upgrade": "* Normal: I am attaching the file here in this email check it. * Executive: \"Please find attached the performance testing report for Sprint 14.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say clearly: \"Please find attached the finalized API documentation for your review.\"",
    "exercise": "",
    "takeaway": "Explicitly state attachment contents to make written communication easy to navigate."
  },
  {
    "id": "p74",
    "number": 74,
    "title": "Could you please provide clarity on...?",
    "hindi": "क्या आप कृपया इस विषय पर अधिक स्पष्टता दे सकते हैं?",
    "whenToUse": "Use this in an email or Slack message when a client, product manager, or vendor gives vague instructions or incomplete specifications.",
    "example": "Email to Product Owner: \"Could you please provide clarity on the user retention requirement mentioned in ticket #402?\"",
    "tip": "Replaces \"I didn't understand\" with a professional request for precise technical clarification.",
    "upgrade": "* Normal: I don't understand your email instructions. * Executive: \"Could you please provide clarity on the target deployment environment for this microservice?\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say naturally: \"Could you please provide clarity on the expected SLA for this customer request?\"",
    "exercise": "",
    "takeaway": "Request technical clarity formally to avoid scope misunderstandings and rework."
  },
  {
    "id": "p75",
    "number": 75,
    "title": "I will keep you updated on...",
    "hindi": "मैं इस विषय पर आपको समय-समय पर सूचित/अपडेट करता रहूँगा।",
    "whenToUse": "Use this at the end of an email when working on a complex task or resolving an ongoing production incident.",
    "example": "Email to Client Manager: \"Our team is currently investigating the server latency issue. I will keep you updated on our progress every two hours.\"",
    "tip": "Gives stakeholders peace of mind that they won't have to chase you for manual status updates.",
    "upgrade": "* Normal: I will send email later when work is done. * Executive: \"I will keep you updated on the progress of our deployment validation steps.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say with confidence: \"I will keep you updated on the system restoration efforts.\"",
    "exercise": "",
    "takeaway": "Reassure leadership with proactive commitments to ongoing communication."
  },
  {
    "id": "p76",
    "number": 76,
    "title": "For ease of reference...",
    "hindi": "आपकी आसानी और संदर्भ के लिए...",
    "whenToUse": "Use this in written communications when linking past tickets, documentation, or attaching reference links in long email threads.",
    "example": "Email to Cross-Functional Team: \"For ease of reference, I have linked the original security guidelines and API specification below.\"",
    "tip": "Saves time for busy executives by providing all necessary context and links right inside the email body.",
    "upgrade": "* Normal: You can see the old ticket link here if you want to read. * Executive: \"For ease of reference, the Confluence page link has been included in this email.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"For ease of reference, I have attached the meeting notes from last week.\"",
    "exercise": "",
    "takeaway": "Provide immediate reference links to respect recipient time and effort."
  },
  {
    "id": "p77",
    "number": 77,
    "title": "Please review and let me know if...",
    "hindi": "कृपया इसकी समीक्षा करें और यदि कोई प्रश्न/सुझाव हो तो मुझे बताएं...",
    "whenToUse": "Use this as a clean, polite closing line in emails where you share a document, pull request (PR), or proposal for approval.",
    "example": "Email to Tech Lead: \"I have updated the automated test suite. Please review and let me know if you have any feedback before we merge.\"",
    "tip": "A modern, professional replacement for archaic colonial phrases like \"Kindly do the needful.\"",
    "upgrade": "* Normal: Kindly do the needful and review my code. * Executive: \"Please review the attached architecture proposal and let me know if any adjustments are needed.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say aloud: \"Please review and let me know if you require any further technical details.\"",
    "exercise": "",
    "takeaway": "Use modern, polite closing phrases instead of outdated colonial English."
  },
  {
    "id": "p78",
    "number": 78,
    "title": "To align with our strategy...",
    "hindi": "हमारी रणनीति के अनुरूप काम करने के लिए...",
    "whenToUse": "Use this in technical proposals or emails when proposing a code refactor, tool shift, or workflow adjustment.",
    "example": "Proposal Email to Management: \"To align with our cloud modernization strategy, we propose migrating our scheduled scripts to serverless functions.\"",
    "tip": "Framing technical changes around strategic alignment ensures your written proposals get executive buy-in much faster.",
    "upgrade": "* Normal: We want to change this code because modern code is better. * Executive: \"To align with our strategy, we are standardizing our microservice deployment templates.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with steady authority: \"To align with our compliance strategy, we are updating our data encryption standards.\"",
    "exercise": "",
    "takeaway": "Tie written technical proposals directly to high-level strategic alignment."
  },
  {
    "id": "p79",
    "number": 79,
    "title": "Due to unforeseen circumstances...",
    "hindi": "अप्रत्याशित/अचानक उत्पन्न हुई परिस्थितियों के कारण...",
    "whenToUse": "Use this in written incident updates or delay notifications when sudden external events (e.g., cloud provider outage, third-party API crash) affect timelines.",
    "example": "Broadcast Email to Stakeholders: \"Due to unforeseen circumstances with our upstream cloud provider, today's release candidate deploy will be delayed by three hours.\"",
    "tip": "Explains delays professionally without sounding like you are making personal or unprofessional excuses.",
    "upgrade": "* Normal: Something bad happened suddenly so release is late. * Executive: \"Due to unforeseen circumstances during data migration, we are rolling back to our previous build.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say clearly: \"Due to unforeseen circumstances, the staging server maintenance will extend by one hour.\"",
    "exercise": "",
    "takeaway": "Communicate unexpected technical delays using formal, objective language."
  },
  {
    "id": "p80",
    "number": 80,
    "title": "I would appreciate your guidance on...",
    "hindi": "मुझे इस विषय पर आपके मार्गदर्शन की सराहना होगी...",
    "whenToUse": "Use this in an email to a mentor, tech lead, or manager when seeking advice on a complex decision or career direction.",
    "example": "Email to Engineering Manager: \"I have evaluated both deployment options. I would appreciate your guidance on which approach best fits our Q3 budget.\"",
    "tip": "Shows humility and respect for leadership experience while demonstrating that you have already done your homework.",
    "upgrade": "* Normal: Help me choose what to do here sir. * Executive: \"I would appreciate your guidance on prioritizing these conflicting client requests.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"I would appreciate your guidance on our team's technology roadmap.\"",
    "exercise": "",
    "takeaway": "Request leadership guidance respectfully while demonstrating thorough prior analysis."
  },
  {
    "id": "p81",
    "number": 81,
    "title": "I am following up on...",
    "hindi": "मैं इस विषय पर आगे की प्रगति/जवाब जानने के लिए दोबारा संपर्क कर रहा/रही हूँ...",
    "whenToUse": "Use this in written messages or emails to politely check the status of a pending request, approval, code review, or unanswered query.",
    "example": "Email to Security Lead: \"I am following up on the security assessment request submitted last Tuesday for the payment gateway module.\"",
    "tip": "It is direct, professional, and firm without sounding pushy or aggressive. It keeps critical dependencies moving forward.",
    "upgrade": "Normal: Why haven't you replied to my previous email yet? Executive: \"I am following up on my previous note regarding the staging server access.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Read aloud 3 times: \"I am following up on the pending architecture approval.\"",
    "exercise": "",
    "takeaway": "Follow up on open requests systematically to keep project dependencies on schedule."
  },
  {
    "id": "p82",
    "number": 82,
    "title": "In reference to your query regarding...",
    "hindi": "आपके द्वारा पूछे गए प्रश्न के संदर्भ में...",
    "whenToUse": "Use this to open a response email when answering specific questions raised by a client, vendor, or cross-functional stakeholder.",
    "example": "Email to Client Architect: \"In reference to your query regarding data encryption at rest, all database volumes are encrypted using AES-256.\"",
    "tip": "Opening with a clear reference shows high attentiveness and ensures the recipient immediately knows which question you are addressing.",
    "upgrade": "Normal: Answering what you asked about data security... Executive: \"In reference to your query regarding server capacity, attached are our peak load metrics.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say smoothly: \"In reference to your query regarding the API rate limits, please find the details below.\"",
    "exercise": "",
    "takeaway": "Acknowledge specific queries upfront to make technical emails easy to digest."
  },
  {
    "id": "p83",
    "number": 83,
    "title": "Please accept this as formal notification that...",
    "hindi": "कृपया इसे इस बात की आधिकारिक/औपचारिक सूचना के रूप में स्वीकार करें कि...",
    "whenToUse": "Use this in critical written announcements like scheduled maintenance windows, system deprecation, or formal project scope changes.",
    "example": "Formal System Broadcast: \"Please accept this as formal notification that the v1 REST API endpoints will be deprecated effective September 1st.\"",
    "tip": "Establishes clear official record and authority. It signals to all recipients that an action is finalized and compliance is required.",
    "upgrade": "Normal: I am telling everyone officially that API v1 will stop working soon. Executive: \"Please accept this as formal notification regarding our scheduled maintenance downtime.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud with steady authority: \"Please accept this as formal notification that our production release window is confirmed for midnight.\"",
    "exercise": "",
    "takeaway": "Use formal notifications to establish clear compliance and operational timelines."
  },
  {
    "id": "p84",
    "number": 84,
    "title": "We would value your feedback on...",
    "hindi": "हम इस विषय पर आपके सुझावों/प्रतिक्रिया की सराहना करेंगे...",
    "whenToUse": "Use this when sharing a draft proposal, architectural blueprint, or process improvement document with stakeholders or peers.",
    "example": "Email to Engineering Leads: \"We have drafted the new CI/CD pipeline guidelines. We would value your feedback on the automated test execution stages.\"",
    "tip": "Demonstrates collaborative leadership. It invites constructive critique before finalizing decisions, reducing team friction later.",
    "upgrade": "Normal: Read this document and tell me what you think. Executive: \"We would value your feedback on the proposed database indexing strategy.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say politely: \"We would value your feedback on the updated sprint workflow.\"",
    "exercise": "",
    "takeaway": "Invite early feedback on technical drafts to build consensus across engineering teams."
  },
  {
    "id": "p85",
    "number": 85,
    "title": "To minimize operational disruption...",
    "hindi": "कामकाज में कम से कम बाधा या रुकावट आए, यह सुनिश्चित करने के लिए...",
    "whenToUse": "Use this in change-management emails when detailing how maintenance, server upgrades, or migrations will be handled quietly.",
    "example": "Maintenance Notice Email: \"To minimize operational disruption, the database migration will be executed during off-peak weekend hours.\"",
    "tip": "Executions care about business continuity. Explaining how you will protect operations reassures business stakeholders.",
    "upgrade": "Normal: We are doing work at night so users don't face problems. Executive: \"To minimize operational disruption, all patch deployments are scheduled post-midnight.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say clearly: \"To minimize operational disruption, we will deploy fallback servers during the cutover.\"",
    "exercise": "",
    "takeaway": "Frame maintenance schedules around protecting operational continuity for the business."
  },
  {
    "id": "p86",
    "number": 86,
    "title": "Kindly note that...",
    "hindi": "कृपया ध्यान दें कि...",
    "whenToUse": "Use this in emails to draw special attention to an important condition, prerequisite, deadline, or technical restriction.",
    "example": "Sprint Release Email: \"Kindly note that all feature PRs must pass regression testing before being merged into the release branch.\"",
    "tip": "Polite yet authoritative way to state rules, constraints, or non-negotiable requirements in written comms.",
    "upgrade": "Normal: Remember one important thing that PRs must pass testing. Executive: \"Kindly note that production access will be restricted during the release window.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say aloud: \"Kindly note that the cut-off time for sprint submissions is 5 PM today.\"",
    "exercise": "",
    "takeaway": "Highlight crucial operational prerequisites cleanly using \"Kindly note that.\""
  },
  {
    "id": "p87",
    "number": 87,
    "title": "As a contingency measure...",
    "hindi": "एक आपातकालीन / बैकअप उपाय के तौर पर...",
    "whenToUse": "Use this in written deployment or migration plans to explain the rollback or fallback strategy if things go wrong.",
    "example": "Release Plan Email: \"As a contingency measure, we have configured automated database snapshots prior to executing the schema script.\"",
    "tip": "Shows risk-conscious, mature engineering. Leaders trust engineers who prepare backup plans before making big production changes.",
    "upgrade": "Normal: If things break, we have a backup ready. Executive: \"As a contingency measure, a rollback script has been fully tested in staging.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"As a contingency measure, our team will be on high alert during the switchover.\"",
    "exercise": "",
    "takeaway": "Always communicate explicit contingency measures to build confidence during complex releases."
  },
  {
    "id": "p88",
    "number": 88,
    "title": "We are actively investigating...",
    "hindi": "हम इस समस्या की सक्रियता से जाँच कर रहे हैं...",
    "whenToUse": "Use this in initial incident broadcast updates when an outage occurs and the root cause is still being analyzed.",
    "example": "Incident Status Email: \"We are actively investigating the elevated response times on the authentication service and will share an update shortly.\"",
    "tip": "Instills confidence during incidents by confirming that engineering is actively working on the problem without panicking.",
    "upgrade": "Normal: The server crashed and we don't know why yet, looking into it. Executive: \"We are actively investigating the memory leak issue in the production cluster.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say firmly: \"We are actively investigating the API gateway latency issue.\"",
    "exercise": "",
    "takeaway": "Provide immediate incident visibility by confirming active investigation efforts."
  },
  {
    "id": "p89",
    "number": 89,
    "title": "Thank you for bringing this to our attention.",
    "hindi": "इस विषय को हमारे ध्यान में लाने के लिए धन्यवाद।",
    "whenToUse": "Use this when a client, QA tester, or user reports a bug, security flaw, or workflow issue in your application.",
    "example": "Email to QA Lead: \"Thank you for bringing this edge-case bug to our attention. Our team has logged Jira ticket #502 to address it.\"",
    "tip": "De-escalates potential frustration instantly. It treats reported issues as valuable feedback rather than annoyances.",
    "upgrade": "Normal: Thanks for telling about this bug we will fix it. Executive: \"Thank you for bringing this security vulnerability to our attention; we are prioritizing a hotfix.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say politely: \"Thank you for bringing this data mismatch to our attention.\"",
    "exercise": "",
    "takeaway": "Acknowledge reported bugs professionally to maintain constructive cross-team rapport."
  },
  {
    "id": "p90",
    "number": 90,
    "title": "Please let me know your preferred availability for...",
    "hindi": "कृपया इस कार्य/मीटिंग के लिए अपनी पसंदीदा उपलब्धता (समय) बताएं...",
    "whenToUse": "Use this when scheduling a technical sync, architecture review, or alignment call with senior executives or external clients.",
    "example": "Email to Vendor Tech Lead: \"We would like to review the integration roadmap. Please let me know your preferred availability for a 30-minute sync this week.\"",
    "tip": "Respects the recipient's schedule while proactively driving meeting setup without sending five back-and-forth emails.",
    "upgrade": "Normal: Tell me when you are free for a meeting call. Executive: \"Please let me know your preferred availability for an architecture review session.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say smoothly: \"Please let me know your preferred availability for a quick alignment call tomorrow.\"",
    "exercise": "",
    "takeaway": "Schedule executive calls efficiently by asking for preferred availability upfront."
  },
  {
    "id": "p91",
    "number": 91,
    "title": "In light of recent developments...",
    "hindi": "हाल ही में हुए बदलावों / घटनाक्रम को देखते हुए...",
    "whenToUse": "Use this in formal emails when adjusting sprint scope, project timelines, or resource plans due to unexpected external factors.",
    "example": "Email to Project Manager: \"In light of recent developments with third-party compliance guidelines, we need to update our data storage architecture.\"",
    "tip": "Provides a clear contextual bridge for why a previous plan or agreement must be altered.",
    "upgrade": "Normal: Because new things happened recently we must change our project plan. Executive: \"In light of recent developments, we are revising our Q4 delivery milestones.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"In light of recent developments, let's re-evaluate our infrastructure estimates.\"",
    "exercise": "",
    "takeaway": "Justify strategy shifts in writing by referencing recent developments explicitly."
  },
  {
    "id": "p92",
    "number": 92,
    "title": "To ensure seamless integration...",
    "hindi": "बिना किसी रुकावट या समस्या के एकीकरण (इंटीग्रेशन) सुनिश्चित करने के लिए...",
    "whenToUse": "Use this when outlining prerequisites, contract definitions, or technical setup requirements for connecting systems.",
    "example": "Email to Client Integration Team: \"To ensure seamless integration, please ensure your endpoints adhere to the JSON schema provided in section two.\"",
    "tip": "Frames technical instructions around achieving a smooth, error-free integration experience for both parties.",
    "upgrade": "Normal: Follow these rules so the API connects properly without bugs. Executive: \"To ensure seamless integration, we recommend conducting end-to-end testing in staging first.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say clearly: \"To ensure seamless integration, let's validate our authentication tokens in pre-prod.\"",
    "exercise": "",
    "takeaway": "Highlight \"seamless integration\" as the business value behind technical compliance."
  },
  {
    "id": "p93",
    "number": 93,
    "title": "I would like to propose an alternative approach.",
    "hindi": "मैं एक वैकल्पिक / दूसरे तरीके का प्रस्ताव रखना चाहता हूँ...",
    "whenToUse": "Use this in an email when proposing a better technical architecture, tool, or timeline than the one currently suggested.",
    "example": "Email to Architecture Board: \"While the monolithic option is simpler, I would like to propose an alternative approach based on microservices for better long-term performance.\"",
    "tip": "Positions you as a constructive thinker who doesn't just critique existing plans but offers better options.",
    "upgrade": "Normal: The current idea is bad, I have a different new idea. Executive: \"I would like to propose an alternative approach that optimizes both execution speed and cost.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"I would like to propose an alternative approach to handling our message queues.\"",
    "exercise": "",
    "takeaway": "Present alternative technical solutions constructively with clear supporting rationale."
  },
  {
    "id": "p94",
    "number": 94,
    "title": "We have successfully mitigated...",
    "hindi": "हमने इस समस्या / खतरे को सफलतापूर्वक कम / समाप्त कर दिया है...",
    "whenToUse": "Use this in incident resolution emails or status reports to announce that a security vulnerability, performance bottleneck, or bug has been contained.",
    "example": "Post-Incident Resolution Email: \"We have successfully mitigated the memory leak issue in the core routing engine; system performance has stabilized.\"",
    "tip": "\"Mitigated\" confirms decisive action was taken to neutralize a risk, reassuring stakeholders that systems are safe.",
    "upgrade": "Normal: We fixed the big memory bug and the system is fine now. Executive: \"We have successfully mitigated the threat and restored full database performance.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say firmly: \"We have successfully mitigated the DDoS risk by updating our firewall rules.\"",
    "exercise": "",
    "takeaway": "Announce incident resolutions using precise, reassuring executive terminology."
  },
  {
    "id": "p95",
    "number": 95,
    "title": "Please advise on the best way forward.",
    "hindi": "आगे बढ़ने के सबसे सही रास्ते/तरीके पर कृपया अपनी सलाह दें...",
    "whenToUse": "Use this to close an email when presenting two or three valid options to a decision-maker and waiting for their sign-off.",
    "example": "Email to Tech Lead: \"Option A offers faster deployment, while Option B provides higher security. Please advise on the best way forward for our team.\"",
    "tip": "Shows that you have laid out the choices clearly and respect leadership authority to make the final call.",
    "upgrade": "Normal: Tell me what decision to make now. Executive: \"We have summarized the trade-offs below; please advise on the best way forward.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say thoughtfully: \"Please advise on the best way forward regarding these conflicting requirements.\"",
    "exercise": "",
    "takeaway": "Present structured options clearly and prompt leadership for final direction."
  },
  {
    "id": "p96",
    "number": 96,
    "title": "For your convenience, I have summarized...",
    "hindi": "आपकी सुविधा के लिए, मैंने संक्षेप में विवरण तैयार किया है...",
    "whenToUse": "Use this at the start of a long email thread or document share to provide a bulleted summary for busy executives.",
    "example": "Email to Director: \"For your convenience, I have summarized the top three findings from our cloud audit report below.\"",
    "tip": "Busy leaders love short summaries. Placing a brief breakdown at the top increases your email response rate dramatically.",
    "upgrade": "Normal: Here is a short summary of the big report so you save time reading. Executive: \"For your convenience, I have summarized the key milestones and budget impact below.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"For your convenience, I have summarized the vendor comparison in a bulleted list.\"",
    "exercise": "",
    "takeaway": "Provide quick summaries at the top of long emails to respect executive time."
  },
  {
    "id": "p97",
    "number": 97,
    "title": "This initiative is currently on hold pending...",
    "hindi": "यह पहल / काम इस कारण से अभी रुका हुआ है...",
    "whenToUse": "Use this in status emails when a project or feature development is paused waiting for external sign-offs, legal approval, or dependencies.",
    "example": "Project Status Email: \"This initiative is currently on hold pending security architecture clearance from the compliance committee.\"",
    "tip": "Clearly separates \"paused due to external dependency\" from \"delayed due to poor engineering execution.\"",
    "upgrade": "Normal: We stopped working on this feature because security hasn't approved it. Executive: \"This deployment is currently on hold pending budget approval from leadership.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say clearly: \"This module is currently on hold pending client sign-off on requirements.\"",
    "exercise": "",
    "takeaway": "State hold reasons explicitly to clarify project status without taking unfair blame."
  },
  {
    "id": "p98",
    "number": 98,
    "title": "We anticipate no impact on...",
    "hindi": "हमारा अनुमान है कि इस पर कोई नकारात्मक असर नहीं पड़ेगा...",
    "whenToUse": "Use this in written communications to reassure stakeholders that a system update, patch, or background change won't disrupt live users or operations.",
    "example": "Release Notice Email: \"We will be applying minor configuration patches tonight; we anticipate no impact on customer-facing services.\"",
    "tip": "Provides explicit peace of mind to business managers who worry about unexpected outages during maintenance.",
    "upgrade": "Normal: Don't worry, this small update won't break anything live. Executive: \"We anticipate no impact on application availability during this background patch.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with steady confidence: \"We anticipate no impact on database throughput during the index optimization.\"",
    "exercise": "",
    "takeaway": "Reassure business leaders by confirming zero anticipated operational disruption."
  },
  {
    "id": "p99",
    "number": 99,
    "title": "Thank you in advance for your cooperation.",
    "hindi": "आपके सहयोग के लिए अग्रिम धन्यवाद।",
    "whenToUse": "Use this as a polite, firm closing line when sending emails requesting action, adherence to new guidelines, or compliance from another team.",
    "example": "Broadcast Email to Developers: \"Please complete the mandatory security audit checklist by Friday afternoon. Thank you in advance for your cooperation.\"",
    "tip": "Sets a professional expectation that the requested action will be completed on time.",
    "upgrade": "Normal: Thanks for doing this work quickly for us. Executive: \"Please submit your resource estimates by EOD. Thank you in advance for your cooperation.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say aloud: \"Thank you in advance for your cooperation in completing the survey.\"",
    "exercise": "",
    "takeaway": "Close action-oriented requests with a firm, respectful note of gratitude."
  },
  {
    "id": "p100",
    "number": 100,
    "title": "Please feel free to reach out if...",
    "hindi": "यदि कोई प्रश्न या आवश्यकता हो तो कृपया बेझिझक मुझसे संपर्क करें...",
    "whenToUse": "Use this as a standard, warm closing phrase in professional emails when delivering documents, reports, or project handovers.",
    "example": "Project Handover Email: \"Attached is the complete system documentation. Please feel free to reach out if you require any technical walk-throughs.\"",
    "tip": "Maintains an open, approachable communication channel for post-delivery support or questions.",
    "upgrade": "Normal: Email or call me anytime if you have questions. Executive: \"Please feel free to reach out if you need additional context on these metrics.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say naturally: \"Please feel free to reach out if you have any questions regarding the roadmap.\"",
    "exercise": "",
    "takeaway": "End written communications with an open, inviting offer of support."
  },
  {
    "id": "p101",
    "number": 101,
    "title": "I empower my team to...",
    "hindi": "मैं अपनी टीम को इस काम को करने की पूरी स्वायत्तता/अधिकार देता हूँ...",
    "whenToUse": "Use this when discussing your management or leadership style with senior leaders, directors, or interviewers.",
    "example": "Leadership Review: \"I empower my team to make tactical architectural decisions within their respective sprint modules.\"",
    "tip": "Demonstrates that you build capable, self-sufficient teams rather than micromanaging every line of code.",
    "upgrade": "* Normal: I let my developers do their own coding decisions. * Executive: \"I empower my team to take full ownership of their technical deliverables.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud 3 times: \"I empower my team to drive technical innovation within our product roadmap.\"",
    "exercise": "",
    "takeaway": "Position yourself as an empowering leader who fosters team autonomy and accountability."
  },
  {
    "id": "p102",
    "number": 102,
    "title": "Let's focus on enabling...",
    "hindi": "चलिए अपना ध्यान सक्षम बनाने / सुविधा प्रदान करने पर लगाते हैं...",
    "whenToUse": "Use this when designing developer tooling, automated CI/CD pipelines, or streamlining processes to help teams build faster.",
    "example": "Engineering All-Hands: \"Rather than imposing strict approval layers, let's focus on enabling developers with automated security scanning tools.\"",
    "tip": "Highlights a modern servant-leadership mindset—removing friction for your team so they can deliver high-quality work.",
    "upgrade": "* Normal: We should help developers do work without friction. * Executive: \"Let's focus on enabling engineering squads with self-service infrastructure.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud with steady conviction: \"Let's focus on enabling cross-functional collaboration across all squads.\"",
    "exercise": "",
    "takeaway": "Focus on enabling your team to boost productivity and morale."
  },
  {
    "id": "p103",
    "number": 103,
    "title": "We need to foster a culture of...",
    "hindi": "हमें इस तरह की कार्य-संस्कृति (कल्चर) को बढ़ावा देने की आवश्यकता है...",
    "whenToUse": "Use this when proposing team norms, continuous learning initiatives, blameless post-mortems, or code quality standards.",
    "example": "Engineering Strategy Sync: \"We need to foster a culture of continuous feedback and blameless incident post-mortems.\"",
    "tip": "Culture sets team execution standards. Mentioning culture shows long-term organizational vision beyond short-term sprint goals.",
    "upgrade": "* Normal: We should make everyone learn new things and work together nicely. * Executive: \"We need to foster a culture of technical excellence and psychological safety.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"We need to foster a culture of proactive knowledge sharing.\"",
    "exercise": "",
    "takeaway": "Shape engineering culture intentionally to drive sustained high performance."
  },
  {
    "id": "p104",
    "number": 104,
    "title": "Let's delegate this to...",
    "hindi": "चलिए यह जिम्मेदारी [नाम] को सौंपते हैं।",
    "whenToUse": "Use this during team planning sessions to assign ownership of specific initiatives to team members for their career growth.",
    "example": "Sprint Delegation Sync: \"Let's delegate the performance tuning task to Vikram—it's a great opportunity for him to step into lead-level responsibilities.\"",
    "tip": "Delegation is not about offloading work; it's a strategic coaching tool to groom future leaders on your team.",
    "upgrade": "* Normal: I will give this hard task to Vikram to do. * Executive: \"Let's delegate this module lead role to Vikram to expand his technical ownership.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say firmly: \"Let's delegate the API documentation refactoring to our junior developers.\"",
    "exercise": "",
    "takeaway": "Use strategic delegation to develop team talent while freeing yourself for high-level strategy."
  },
  {
    "id": "p105",
    "number": 105,
    "title": "I take full responsibility for...",
    "hindi": "मैं इस परिणाम/गलती की पूरी जिम्मेदारी और जवाबदेही लेता हूँ...",
    "whenToUse": "Use this when a production bug, missed milestone, or incident happens under your leadership, showing ultimate accountability.",
    "example": "Executive Incident Review: \"I take full responsibility for the delayed deployment; we are conducting a post-mortem to prevent this recurrence.\"",
    "tip": "True leaders shield their teams during failures and share credit during successes. Taking full ownership builds immense executive respect.",
    "upgrade": "* Normal: My developer made a mistake that caused the crash. * Executive: \"I take full responsibility for the release outage and am driving our recovery plan.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud with calm authority: \"I take full responsibility for the delivery delay on this epic.\"",
    "exercise": "",
    "takeaway": "Own team failures publicly to demonstrate authentic leadership integrity."
  },
  {
    "id": "p106",
    "number": 106,
    "title": "To align our strategic vision...",
    "hindi": "हमारी रणनीतिक दृष्टि और दीर्घकालिक दृष्टिकोण को एक समान बनाने के लिए...",
    "whenToUse": "Use this when presenting quarterly technology roadmaps, platform migrations, or team restructurings to executive stakeholders.",
    "example": "Quarterly Planning Call: \"To align our strategic vision, our engineering roadmap for H2 focuses heavily on cloud cost optimization and AI automation.\"",
    "tip": "Connects day-to-day engineering deliverables to broad company objectives, ensuring your team gets funding and recognition.",
    "upgrade": "* Normal: To make sure everyone agrees on future goals... * Executive: \"To align our strategic vision, we are modernizing our core data pipeline.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"To align our strategic vision, let's review our architecture principles.\"",
    "exercise": "",
    "takeaway": "Anchor major technology proposals to overarching strategic vision."
  },
  {
    "id": "p107",
    "number": 107,
    "title": "I'd like to champion this initiative.",
    "hindi": "मैं इस नई पहल / प्रोजेक्ट की अगुवाई और नेतृत्व करना चाहता हूँ।",
    "whenToUse": "Use this when volunteering to lead an innovative cross-departmental initiative, such as adopting AI tools, automated testing, or security standards.",
    "example": "Management Strategy Call: \"I'd like to champion this AI code assistant trial across our enterprise engineering teams.\"",
    "tip": "\"Championing\" an initiative demonstrates proactive executive presence and readiness for promotion.",
    "upgrade": "* Normal: I want to lead this new automation project myself. * Executive: \"I'd like to champion this cloud migration initiative for our product division.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"I'd like to champion this internal mentorship program.\"",
    "exercise": "",
    "takeaway": "Step forward to champion strategic initiatives to accelerate your career growth."
  },
  {
    "id": "p108",
    "number": 108,
    "title": "We need to mentor and scale...",
    "hindi": "हमें टीम के सदस्यों का मार्गदर्शन करने और उनकी क्षमताओं को बढ़ाने की आवश्यकता है...",
    "whenToUse": "Use this when discussing team capacity growth, onboarding frameworks, or junior developer progression with management.",
    "example": "People Management Sync: \"As we double our team headcount, we need to mentor and scale our junior engineers through structured buddy systems.\"",
    "tip": "Focusing on scaling people alongside code shows that you are a true people leader who plans for sustainable growth.",
    "upgrade": "* Normal: We need to train new developers so they learn quickly. * Executive: \"We need to mentor and scale our engineering talent to support rapid product expansion.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"We need to mentor and scale our mid-level developers for lead roles.\"",
    "exercise": "",
    "takeaway": "Prioritize mentoring talent to build scalable, high-performing engineering teams."
  },
  {
    "id": "p109",
    "number": 109,
    "title": "Let's establish transparent feedback loops.",
    "hindi": "चलिए पारदर्शी प्रतिक्रिया और फीडबैक की व्यवस्था स्थापित करते हैं।",
    "whenToUse": "Use this when improving team communication, sprint retrospectives, or cross-functional working arrangements.",
    "example": "Retrospective Facilitation: \"To ensure continuous improvement, let's establish transparent feedback loops between developers and product managers.\"",
    "tip": "Transparent feedback loops prevent toxicity, eliminate surprises during annual reviews, and accelerate delivery quality.",
    "upgrade": "* Normal: Everyone should give honest feedback openly to each other. * Executive: \"Let's establish transparent feedback loops across our release engineering squads.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say clearly: \"Let's establish transparent feedback loops with our key client stakeholders.\"",
    "exercise": "",
    "takeaway": "Build open feedback channels to maintain team trust and operational agility."
  },
  {
    "id": "p110",
    "number": 110,
    "title": "I trust my team's recommendation on...",
    "hindi": "मुझे इस विषय पर अपनी टीम की सिफारिश और समझ पर पूरा भरोसा है...",
    "whenToUse": "Use this in senior leadership meetings when defending a technical tool choice or architecture decision proposed by your team.",
    "example": "Executive Leadership Board: \"While both frameworks are viable, I trust my team's recommendation on selecting React for our frontend overhaul.\"",
    "tip": "Publicly backing your team in front of upper management earns fierce loyalty and builds a reputation as an empowering leader.",
    "upgrade": "* Normal: My team says Option A is good so we should do Option A. * Executive: \"I trust my team's recommendation on selecting our primary cloud database provider.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say firmly and proudly: \"I trust my team's recommendation on our new security framework.\"",
    "exercise": "",
    "takeaway": "Demonstrate trust in your team's technical expertise to earn lasting loyalty."
  },
  {
    "id": "p111",
    "number": 111,
    "title": "Let's cultivate psychological safety.",
    "hindi": "चलिए ऐसा माहौल बनाते हैं जहाँ हर कोई बिना डर के अपनी बात रख सके।",
    "whenToUse": "Use this when setting team norms during retrospectives or after a major production failure to ensure engineers feel safe raising concerns or admitting mistakes without fear of blame.",
    "example": "Team Retrospective: \"To solve this root cause effectively, let's cultivate psychological safety so everyone can speak openly about what went wrong during the deployment.\"",
    "tip": "Psychological safety is the single highest-performing trait of elite tech teams. Mentioning it shows modern, high-EQ leadership.",
    "upgrade": "* Normal: Nobody will scold you, just tell the truth about who broke the build. * Executive: \"Let's cultivate psychological safety so we can conduct a blameless post-mortem.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud 3 times: \"Let's cultivate psychological safety to encourage innovation across all squads.\"",
    "exercise": "",
    "takeaway": "Create fear-free environments where engineers take calculated risks and report issues fast."
  },
  {
    "id": "p112",
    "number": 112,
    "title": "We need to operationalize this vision.",
    "hindi": "हमें इस विचार / रणनीति को व्यावहारिक कार्यप्रणाली में बदलने की आवश्यकता है...",
    "whenToUse": "Use this when taking abstract corporate goals or high-level strategic plans and translating them into tangible engineering workflows and Jira tasks.",
    "example": "Quarterly Planning Session: \"Management wants us to adopt AI automation this year; now we need to operationalize this vision with specific sprint deliverables.\"",
    "tip": "Bridges the gap between executive strategy and daily technical execution, proving you can execute high-level plans seamlessly.",
    "upgrade": "* Normal: Management gave an idea, now we must start doing daily tasks for it. * Executive: \"We need to operationalize this vision through clear architectural guidelines.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud with conviction: \"We need to operationalize this vision across our DevOps pipeline.\"",
    "exercise": "",
    "takeaway": "Turn abstract business strategies into concrete engineering action plans."
  },
  {
    "id": "p113",
    "number": 113,
    "title": "I want to recognize [Name]'s contribution to...",
    "hindi": "मैं इस काम में [नाम] के विशेष योगदान की सराहना/प्रशंसा करना चाहता हूँ...",
    "whenToUse": "Use this in team meetings, sprint reviews, or email updates to give public credit to a team member who went above and beyond.",
    "example": "Sprint Review Call: \"Before we conclude, I want to recognize Rahul's contribution to resolving that critical memory leak over the weekend.\"",
    "tip": "Public recognition boosts team morale exponentially. Strong leaders always shine the spotlight on their team members' achievements.",
    "upgrade": "* Normal: Rahul worked very hard on this bug so thanks to Rahul. * Executive: \"I want to recognize Rahul's contribution to optimizing our cloud database costs.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say smoothly: \"I want to recognize Neha's contribution to establishing our automated test framework.\"",
    "exercise": "",
    "takeaway": "Praise team achievements publicly to build morale and loyalty."
  },
  {
    "id": "p114",
    "number": 114,
    "title": "Let's align on performance standards.",
    "hindi": "चलिए प्रदर्शन के मानकों और अपेक्षाओं पर सहमति बना लेते हैं।",
    "whenToUse": "Use this when onboarding new team members, establishing code review guidelines, or setting performance benchmarks for a release.",
    "example": "Engineering Kickoff: \"Before we start building the microservices, let's align on performance standards for latency and unit test coverage.\"",
    "tip": "Setting clear standards upfront prevents awkward performance management conversations later.",
    "upgrade": "* Normal: Let's decide how good our code quality should be. * Executive: \"Let's align on performance standards before commencing system architecture design.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say firmly: \"Let's align on performance standards for our API responses.\"",
    "exercise": "",
    "takeaway": "Define clear benchmarks early to maintain consistent engineering quality."
  },
  {
    "id": "p115",
    "number": 115,
    "title": "This is a strategic imperative.",
    "hindi": "यह एक अत्यंत आवश्यक और रणनीतिक कदम है जिसे टाला नहीं जा सकता।",
    "whenToUse": "Use this when defending an urgent budget request, security upgrade, or platform overhaul that cannot be delayed.",
    "example": "Executive Leadership Board: \"Upgrading our legacy authentication infrastructure to OAuth 2.0 is a strategic imperative for enterprise compliance.\"",
    "tip": "\"Strategic imperative\" signals to executives that the project isn't just \"nice to have\"—it's vital for business survival or growth.",
    "upgrade": "* Normal: We really need to update this old security software immediately. * Executive: \"Migrating to a zero-trust architecture is a strategic imperative for us.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with strong authority: \"Achieving zero-downtime deployment is a strategic imperative for our platform.\"",
    "exercise": "",
    "takeaway": "Label vital technical initiatives as strategic imperatives to secure executive buy-in."
  },
  {
    "id": "p116",
    "number": 116,
    "title": "Let's remove friction from the developer experience.",
    "hindi": "चलिए डेवलपर्स के काम करने के रास्ते से रुकावटों और झंझटों को खत्म करते हैं।",
    "whenToUse": "Use this when pitching developer tooling, automated CI/CD builds, or environment setup automation to leadership.",
    "example": "DevOps Strategy Session: \"By simplifying our local Docker setup, let's remove friction from the developer experience and speed up onboarding.\"",
    "tip": "Framing process improvements around \"Developer Experience\" (DevEx) shows modern tech leadership focused on developer velocity.",
    "upgrade": "* Normal: We should make code setup easy so developers don't waste time. * Executive: \"Let's remove friction from the developer experience through automated environment provisioning.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"Let's remove friction from the developer experience by streamlining build approvals.\"",
    "exercise": "",
    "takeaway": "Optimize developer experience to directly boost engineering output and job satisfaction."
  },
  {
    "id": "p117",
    "number": 117,
    "title": "We must manage trade-offs intentionally.",
    "hindi": "हमें जानबूझकर और सोच-समझकर फायदे और नुकसान के बीच संतुलन बनाना होगा।",
    "whenToUse": "Use this when balancing competing demands like speed of delivery vs. code quality, or feature scope vs. budget constraints.",
    "example": "Project Strategy Call: \"We can release faster by deferring non-critical features, but we must manage trade-offs intentionally regarding technical debt.\"",
    "tip": "Acknowledges that engineering decisions require trade-offs, demonstrating thoughtful leadership over impulsive choices.",
    "upgrade": "* Normal: We have to choose what bad thing we can accept right now. * Executive: \"We must manage trade-offs intentionally between time-to-market and platform scalability.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"We must manage trade-offs intentionally when adjusting our delivery scope.\"",
    "exercise": "",
    "takeaway": "Make technical compromises deliberately and transparently."
  },
  {
    "id": "p118",
    "number": 118,
    "title": "I am committed to supporting your professional development.",
    "hindi": "मैं आपके व्यावसायिक विकास और करियर में वृद्धि में मदद करने के लिए प्रतिबद्ध हूँ।",
    "whenToUse": "Use this in 1-on-1 career development syncs with team members when setting learning goals, certifications, or promotion roadmaps.",
    "example": "1-on-1 Career Sync: \"In addition to your sprint work, I am committed to supporting your professional development toward becoming a Tech Lead.\"",
    "tip": "Invested managers build loyal teams. Explicitly offering career support reduces employee attrition and drives engagement.",
    "upgrade": "* Normal: I will help you get promoted and learn new skills. * Executive: \"I am committed to supporting your professional development through dedicated learning hours.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say warmly and sincerely: \"I am committed to supporting your professional development within our organization.\"",
    "exercise": "",
    "takeaway": "Actively support team career growth to build trust and retain top engineering talent."
  },
  {
    "id": "p119",
    "number": 119,
    "title": "Let's establish clear succession planning.",
    "hindi": "चलिए अगले लीडर्स और बैकअप तैयार करने की स्पष्ट योजना बनाते हैं।",
    "whenToUse": "Use this when identifying secondary owners for critical legacy systems, team leads, or key architectural modules.",
    "example": "Leadership Risk Assessment: \"To prevent single-point-of-failure risks on our key modules, let's establish clear succession planning across all squad leads.\"",
    "tip": "Eliminates \"bus factor\" risk in engineering. It proves that you build resilient organizational structures that operate without you.",
    "upgrade": "* Normal: If someone leaves the job we need someone else ready to do their work. * Executive: \"Let's establish clear succession planning to protect business continuity.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with authority: \"Let's establish clear succession planning for our core infrastructure architects.\"",
    "exercise": "",
    "takeaway": "Build leadership redundancy to ensure operational continuity under any circumstance."
  },
  {
    "id": "p120",
    "number": 120,
    "title": "We are transitioning from a reactive to a proactive state.",
    "hindi": "हम समस्याओं के आने पर रिएक्ट करने के बजाय, उन्हें पहले ही रोकने की स्थिति में बदल रहे हैं।",
    "whenToUse": "Use this when introducing monitoring tools, automated testing, or predictive maintenance to move away from constant firefighting.",
    "example": "Engineering All-Hands: \"By implementing APM telemetry and automated alerts, we are transitioning from a reactive to a proactive state in incident management.\"",
    "tip": "One of the ultimate goals of engineering management. Proactive teams spend less time fixing crashes and more time building value.",
    "upgrade": "* Normal: We are stopping daily firefighting and starting to fix bugs before they crash. * Executive: \"We are transitioning from a reactive to a proactive state across our platform operations.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"We are transitioning from a reactive to a proactive state in our cloud security posture.\"",
    "exercise": "",
    "takeaway": "Shift operational culture from constant firefighting to proactive prevention."
  },
  {
    "id": "p121",
    "number": 121,
    "title": "In my previous role, I was responsible for...",
    "hindi": "अपनी पिछली भूमिका में, मैं इस काम के लिए जिम्मेदार था/थी...",
    "whenToUse": "Use this as a clean, structured opening when answering \"Tell me about yourself\" or describing your past technical scope during an interview.",
    "example": "Technical Interview Opening: \"In my previous role, I was responsible for leading a team of five developers in architecting automated RPA workflows and data integration pipelines.\"",
    "tip": "Sets a professional baseline immediately. Instead of talking about duties randomly, it frames your past experience in terms of explicit responsibility and scope.",
    "upgrade": "* Normal: In my old job I used to do coding and testing. * Executive: \"In my previous role, I was responsible for driving microservice development and maintaining platform uptime.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Read aloud 3 times: \"In my previous role, I was responsible for designing low-latency REST APIs.\"",
    "exercise": "",
    "takeaway": "Frame past work experience around ownership and scope of responsibility."
  },
  {
    "id": "p122",
    "number": 122,
    "title": "To give you context...",
    "hindi": "आपको इस स्थिति की पृष्ठभूमि (कॉन्टेक्स्ट) समझाने के लिए...",
    "whenToUse": "Use this at the beginning of a behavioral question answer (using the STAR method) to set up the situation before jumping into your technical action.",
    "example": "Behavioral Interview Answer: \"To give you context, our core database was experiencing 40% query latency during peak sales hours, which threatened our SLA commitments.\"",
    "tip": "Interviewers need enough background to appreciate your solution. \"To give you context\" keeps the situation brief, relevant, and focused.",
    "upgrade": "* Normal: First I will tell you the background story of what happened. * Executive: \"To give you context, we were migrating legacy data pipelines to AWS under a tight two-month deadline.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say smoothly: \"To give you context, our team was managing a legacy monolithic codebase with zero unit test coverage.\"",
    "exercise": "",
    "takeaway": "Set up interview scenarios quickly using clear contextual framing."
  },
  {
    "id": "p123",
    "number": 123,
    "title": "The key metric I targeted was...",
    "hindi": "मुख्य मापदंड (मीट्रिक) जिसे हासिल करना मेरा लक्ष्य था...",
    "whenToUse": "Use this when explaining the measurable results of a project or system you built during a behavioral or technical round.",
    "example": "System Design Interview: \"When refactoring this automated pipeline, the key metric I targeted was reducing execution time from 45 minutes down to under 10 minutes.\"",
    "tip": "Top-tier interviewers look for engineers who think in business and performance metrics rather than just writing lines of code.",
    "upgrade": "* Normal: My goal was to make the program run faster. * Executive: \"The key metric I targeted was improving system throughput by 35% without increasing cloud server costs.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"The key metric I targeted was maintaining 99.99% system availability during the release.\"",
    "exercise": "",
    "takeaway": "Demonstrate high-impact engineering by linking accomplishments to target metrics."
  },
  {
    "id": "p124",
    "number": 124,
    "title": "When faced with this trade-off, I evaluated...",
    "hindi": "जब मेरे सामने यह समझौता (ट्रेड-ऑफ) करने की स्थिति आई, तो मैंने इन पहलुओं की समीक्षा की...",
    "whenToUse": "Use this when answering questions about technical decision-making, such as choosing between speed vs. cost, or SQL vs. NoSQL.",
    "example": "Architecture Interview: \"When faced with this trade-off between execution speed and memory consumption, I evaluated the long-term server scaling costs.\"",
    "tip": "Proves that you don't pick technologies based on hype or personal bias, but through objective engineering evaluation.",
    "upgrade": "* Normal: I had two options so I checked which one was better. * Executive: \"When faced with this trade-off, I evaluated the trade-offs between rapid deployment and technical debt.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"When faced with this trade-off, I evaluated consistency versus availability based on the CAP theorem.\"",
    "exercise": "",
    "takeaway": "Highlight objective trade-off evaluation to show senior-level design maturity."
  },
  {
    "id": "p125",
    "number": 125,
    "title": "I spearheaded the transition to...",
    "hindi": "मैंने इस नए सिस्टम / तकनीक को अपनाने में अग्रणी भूमिका निभाई...",
    "whenToUse": "Use this when describing a major tool, architecture, or process migration that you personally led or championed in your past team.",
    "example": "Experience Discussion: \"I spearheaded the transition from manual regression testing to an automated CI/CD deployment pipeline across our business unit.\"",
    "tip": "\"Spearheaded\" is a strong power verb. It highlights active leadership and driving change over passive participation.",
    "upgrade": "* Normal: I started using automated testing in my team. * Executive: \"I spearheaded the transition to containerized microservices, reducing deployment downtime to zero.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say firmly: \"I spearheaded the transition to automated deployment monitoring tools.\"",
    "exercise": "",
    "takeaway": "Use active impact verbs like \"spearheaded\" to highlight your initiative."
  },
  {
    "id": "p126",
    "number": 126,
    "title": "To navigate this technical constraint...",
    "hindi": "इस तकनीकी बाधा / सीमा को दूर करने के लिए...",
    "whenToUse": "Use this when describing how you solved a tough technical challenge under tight constraints like legacy code, low budget, or strict security rules.",
    "example": "Problem-Solving Interview Question: \"To navigate this technical constraint of legacy database limits, I implemented an in-memory Redis cache layer.\"",
    "tip": "Highlights resourcefulness and problem-solving capability—showing you don't give up when encountering hard system limitations.",
    "upgrade": "* Normal: Because the system was old, I found a trick to fix the problem. * Executive: \"To navigate this technical constraint, we designed an asynchronous event processing mechanism.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"To navigate this technical constraint, I optimized our API payload structure.\"",
    "exercise": "",
    "takeaway": "Demonstrate resourcefulness by explaining how you navigate complex technical constraints."
  },
  {
    "id": "p127",
    "number": 127,
    "title": "My approach to handling ambiguity is...",
    "hindi": "अनिश्चितता / अस्पष्ट स्थितियों से निपटने का मेरा तरीका यह है...",
    "whenToUse": "Use this when answering behavioral questions about how you handle unclear client requirements, shifting priorities, or incomplete documentation.",
    "example": "Behavioral Round: \"My approach to handling ambiguity is to break down vague goals into small, testable assumptions and iterate rapidly with stakeholders.\"",
    "tip": "Ambiguity is common in senior IT roles. Showing a systematic framework to create clarity out of chaos sets you apart instantly.",
    "upgrade": "* Normal: When requirements are confused, I ask many questions to clarify. * Executive: \"My approach to handling ambiguity is to establish baseline requirements and drive stakeholder alignment.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with steady confidence: \"My approach to handling ambiguity is to focus on rapid prototyping and iterative feedback.\"",
    "exercise": "",
    "takeaway": "Show that you thrive in ambiguous situations by applying a structured clarification process."
  },
  {
    "id": "p128",
    "number": 128,
    "title": "A lesson I took away from that failure was...",
    "hindi": "उस असफलता / गलती से जो सबक मैंने सीखा, वह यह था...",
    "whenToUse": "Use this when answering \"Tell me about a time you made a mistake or failed\" without sounding defensive or incompetent.",
    "example": "Failure Scenario Question: \"While the deployment was delayed, a key lesson I took away from that failure was the importance of automated rollback checks.\"",
    "tip": "Great managers don't expect perfection; they look for self-awareness and continuous learning from past technical mistakes.",
    "upgrade": "* Normal: I made a mistake in code, but next time I didn't do it again. * Executive: \"A lesson I took away from that failure was to implement rigorous pre-deployment validation.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say calmly: \"A lesson I took away from that failure was to never bypass security reviews under time pressure.\"",
    "exercise": "",
    "takeaway": "Frame past failures around growth, self-awareness, and institutionalized learning."
  },
  {
    "id": "p129",
    "number": 129,
    "title": "I prioritize deliverables based on...",
    "hindi": "मैं प्राथमिकताओं को इस आधार पर तय करता/करती हूँ...",
    "whenToUse": "Use this when asked how you manage tight deadlines, multiple competing tasks, or high sprint workloads.",
    "example": "Time Management Question: \"I prioritize deliverables based on business impact, system dependencies, and SLA commitments.\"",
    "tip": "Shows that your task management is grounded in logical business value rather than doing whatever task comes in first.",
    "upgrade": "* Normal: I do urgent work first, then I do other small work. * Executive: \"I prioritize deliverables based on critical path dependencies and risk impact.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say clearly: \"I prioritize deliverables based on client SLAs and strategic release milestones.\"",
    "exercise": "",
    "takeaway": "Demonstrate structured task prioritization aligned with business value."
  },
  {
    "id": "p130",
    "number": 130,
    "title": "Do you have any specific concerns about my profile?",
    "hindi": "क्या मेरे प्रोफाइल या अनुभव को लेकर आपके मन में कोई विशिष्ट संदेह/चिंता है?",
    "whenToUse": "Use this as your final closing question when the interviewer asks, \"Do you have any questions for us?\"",
    "example": "Interview Closing: \"Thank you for walking me through the team structure. Before we wrap up, do you have any specific concerns about my profile that I can clarify?\"",
    "tip": "This is a bold, high-impact question. It gives you a final chance to address any hidden doubts or objections before you leave the call.",
    "upgrade": "* Normal: Am I selected for this role or do you have doubts? * Executive: \"Do you have any specific concerns about my technical background that I can address for you today?\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with quiet confidence and warmth: \"Before we close, do you have any specific concerns about my experience with cloud migrations?\"",
    "exercise": "",
    "takeaway": "Ask directly for feedback before closing to address any lingering interviewer doubts."
  },
  {
    "id": "p131",
    "number": 131,
    "title": "I thrive in cross-functional environments.",
    "hindi": "मैं बहु-विषयक / विभिन्न विभागों की टीमों (क्रॉस-फंक्शनल वातावरण) के साथ मिलकर काम करने में उत्कृष्ट प्रदर्शन करता/करती हूँ।",
    "whenToUse": "Use this in behavioral interviews when asked about working with non-technical teams like product managers, designers, QA, or business analysts.",
    "example": "Interview Response: \"I thrive in cross-functional environments where I can bridge the gap between technical developers, product managers, and UI/UX teams.\"",
    "tip": "Signals high emotional intelligence (EQ) and adaptability—qualities essential for moving beyond isolated development into technical leadership.",
    "upgrade": "* Normal: I am good at working with different departments. * Executive: \"I thrive in cross-functional environments that require close alignment between engineering and business units.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud 3 times: \"I thrive in cross-functional environments that prioritize rapid feedback and continuous delivery.\"",
    "exercise": "",
    "takeaway": "Showcase your ability to collaborate across business boundaries to deliver complete technical solutions."
  },
  {
    "id": "p132",
    "number": 132,
    "title": "My technical philosophy centers on...",
    "hindi": "मेरा तकनीकी दर्शन / दृष्टिकोण इस मुख्य सिद्धांत पर आधारित है...",
    "whenToUse": "Use this during senior engineering or architect interviews when asked about code quality, system design principles, or architectural choices.",
    "example": "System Design Round: \"My technical philosophy centers on modular architecture, scalability, and writing clean, self-documenting code.\"",
    "tip": "Framing your beliefs as a \"philosophy\" demonstrates deep, thoughtful experience rather than just following tactical tutorials or frameworks.",
    "upgrade": "* Normal: I always like to write good code and make simple systems. * Executive: \"My technical philosophy centers on building resilient systems with minimal technical debt.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with quiet authority: \"My technical philosophy centers on simplicity, automation, and robust error handling.\"",
    "exercise": "",
    "takeaway": "Define your engineering philosophy to establish executive presence during technical discussions."
  },
  {
    "id": "p133",
    "number": 133,
    "title": "I took the initiative to...",
    "hindi": "मैंने इस काम की स्वयं पहल की और आगे बढ़कर जिम्मेदारी ली...",
    "whenToUse": "Use this when answering questions about self-motivation, proactivity, or going beyond your daily assigned task list.",
    "example": "Behavioral Interview Answer: \"Seeing that our deployment process was manual and error-prone, I took the initiative to build a basic CI/CD script over the weekend.\"",
    "tip": "\"Initiative\" separates passive task-executors from top-tier engineering talent who proactively solve organizational pain points.",
    "upgrade": "* Normal: I did extra work on my own without anyone asking me. * Executive: \"I took the initiative to audit our cloud spending, which identified a 20% cost-saving opportunity.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say proudly: \"I took the initiative to document our legacy APIs for new team members.\"",
    "exercise": "",
    "takeaway": "Highlight proactive problem-solving to show leadership potential regardless of your formal title."
  },
  {
    "id": "p134",
    "number": 134,
    "title": "That was a classic buy-versus-build decision.",
    "hindi": "वह एक क्लासिक फैसला था कि हमें यह समाधान खुद बनाना चाहिए या बाज़ार से खरीदना चाहिए...",
    "whenToUse": "Use this in architectural or senior management interviews when discussing why your team chose a third-party tool over custom development (or vice versa).",
    "example": "Architecture Interview Answer: \"When selecting our logging infrastructure, that was a classic buy-versus-build decision where speed-to-market outweighed custom coding.\"",
    "tip": "Shows business acumen. Senior engineers recognize that writing custom code isn't always the best use of company time or resources.",
    "upgrade": "* Normal: We had to decide whether to make the software or buy an existing tool. * Executive: \"That was a classic buy-versus-build decision, and we opted for an enterprise vendor to accelerate launch timelines.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"That was a classic buy-versus-build decision driven by our strict delivery deadline.\"",
    "exercise": "",
    "takeaway": "Demonstrate business sense by discussing buy-versus-build trade-offs explicitly."
  },
  {
    "id": "p135",
    "number": 135,
    "title": "I ensured full compliance with...",
    "hindi": "मैंने सभी नियमों और मानकों (अनुपालन) का पूरी तरह से पालन सुनिश्चित किया...",
    "whenToUse": "Use this when describing past projects that involved security guidelines, regulatory frameworks, data privacy rules (GDPR/HIPAA), or corporate coding standards.",
    "example": "Project Deep-Dive: \"While building the payment module, I ensured full compliance with PCI-DSS security standards and data encryption protocols.\"",
    "tip": "Emphasizing governance and compliance shows you build enterprise-ready solutions rather than fragile, insecure prototypes.",
    "upgrade": "* Normal: I made sure our code followed all the company's safety rules. * Executive: \"I ensured full compliance with regional data governance and privacy policies.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say with conviction: \"I ensured full compliance with our internal coding and security standards.\"",
    "exercise": "",
    "takeaway": "Highlight compliance adherence to prove your readiness for enterprise-scale engineering."
  },
  {
    "id": "p136",
    "number": 136,
    "title": "To measure the success of this project, we tracked...",
    "hindi": "इस प्रोजेक्ट की सफलता को मापने के लिए, हमने इन मीट्रिक्स पर नज़र रखी...",
    "whenToUse": "Use this when concluding an interview story about a project you led or built, grounding your final results in quantifiable metrics.",
    "example": "Scenario Question: \"To measure the success of this project, we tracked API response latency, memory overhead, and customer error rates.\"",
    "tip": "Connects your engineering actions directly to outcomes. Interviewers remember candidates who talk about measurable results.",
    "upgrade": "* Normal: We checked if the project was successful by checking bug reports. * Executive: \"To measure the success of this project, we tracked user adoption rates and system uptime metrics.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"To measure the success of this project, we tracked monthly infrastructure savings.\"",
    "exercise": "",
    "takeaway": "Validate your engineering impact by highlighting clear success metrics."
  },
  {
    "id": "p137",
    "number": 137,
    "title": "I adapt my communication style depending on...",
    "hindi": "मैं अपने बात करने के तरीके को इसके अनुसार ढालता/ढालती हूँ...",
    "whenToUse": "Use this when asked how you explain technical details to non-technical stakeholders, management, or junior engineers.",
    "example": "Soft Skills Interview Question: \"I adapt my communication style depending on whether I'm presenting technical architecture to engineers or ROI metrics to executives.\"",
    "tip": "Versatility in communication is a hallmark of elite tech leaders. It proves you can speak both \"code\" and \"business.\"",
    "upgrade": "* Normal: I talk differently to tech people and non-tech people. * Executive: \"I adapt my communication style depending on the stakeholder's technical depth and strategic focus.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with confidence: \"I adapt my communication style depending on the audience's priorities.\"",
    "exercise": "",
    "takeaway": "Show communication agility across technical and business audiences."
  },
  {
    "id": "p138",
    "number": 138,
    "title": "My goal for the next 3 to 5 years is to...",
    "hindi": "अगले 3 से 5 वर्षों के लिए मेरा लक्ष्य यह है कि...",
    "whenToUse": "Use this when answering the standard \"Where do you see yourself in 5 years?\" career progression question.",
    "example": "Career Vision Answer: \"My goal for the next 3 to 5 years is to transition from a Senior Developer into a Principal Architect role, driving enterprise platform design.\"",
    "tip": "Keep your answer focused on skill growth, domain mastery, and increased impact rather than just chasing corporate titles.",
    "upgrade": "* Normal: In 5 years I want to become a manager in this company. * Executive: \"My goal for the next 3 to 5 years is to deepen my architectural expertise and lead high-impact engineering teams.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say clearly: \"My goal for the next 3 to 5 years is to master cloud architecture and mentor junior talent.\"",
    "exercise": "",
    "takeaway": "Articulate a structured 3-to-5-year vision focused on technical growth and value creation."
  },
  {
    "id": "p139",
    "number": 139,
    "title": "I actively stay updated with industry trends by...",
    "hindi": "मैं उद्योग के नए रुझानों और तकनीकों के साथ इस माध्यम से अपडेट रहता/रहती हूँ...",
    "whenToUse": "Use this when asked how you keep up with fast-changing technologies like Generative AI, cloud tools, or security frameworks.",
    "example": "Technical Aptitude Question: \"I actively stay updated with industry trends by experimenting with open-source projects, reading engineering blogs, and taking specialized cloud certifications.\"",
    "tip": "Demonstrates a continuous learning mindset, assuring interviewers that your technical skills will never become obsolete.",
    "upgrade": "* Normal: I read tech news and watch YouTube videos to learn new things. * Executive: \"I actively stay updated with industry trends by following research papers and building hands-on proof-of-concepts.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say enthusiastically: \"I actively stay updated with industry trends through tech podcasts and hands-on side projects.\"",
    "exercise": "",
    "takeaway": "Highlight active continuous learning habits to showcase long-term adaptability."
  },
  {
    "id": "p140",
    "number": 140,
    "title": "I am looking for a role where I can drive...",
    "hindi": "मैं एक ऐसी भूमिका की तलाश कर रहा/रही हूँ जहाँ मैं योगदान दे सकूँ और परिणाम ला सकूँ...",
    "whenToUse": "Use this when asked \"Why are you looking for a job change?\" or \"Why do you want to join our company?\"",
    "example": "Motivation Answer: \"I am looking for a role where I can drive technical innovation, scale backend architectures, and mentor high-performing teams.\"",
    "tip": "Frames your job search around what you want to contribute and build rather than complaining about your current employer.",
    "upgrade": "* Normal: I want a new job because my current company has no growth. * Executive: \"I am looking for a role where I can drive large-scale automation and architectural transformation.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with quiet conviction: \"I am looking for a role where I can drive platform reliability and engineering excellence.\"",
    "exercise": "",
    "takeaway": "Frame your job transition around driving value and expanding technical impact."
  },
  {
    "id": "p141",
    "number": 141,
    "title": "I approach system design from a domain-driven perspective.",
    "hindi": "मैं सिस्टम डिज़ाइन को डोमेन-ड्रिवन (व्यवसाय-केंद्रित) दृष्टिकोण से हल करता/करती हूँ।",
    "whenToUse": "Use this in senior system design interviews to explain how you map software architecture directly to real-world business domains and capabilities.",
    "example": "System Design Round: \"When breaking down this monolith into microservices, I approach system design from a domain-driven perspective to ensure bounded contexts are clear.\"",
    "tip": "Shows that you design software around actual business needs and workflows, rather than creating over-engineered technical abstractions for their own sake.",
    "upgrade": "* Normal: I design software by dividing code into small parts based on business functions. * Executive: \"I approach system design from a domain-driven perspective to align software modules with core business domains.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud 3 times: \"I approach system design from a domain-driven perspective to maintain clear module boundaries.\"",
    "exercise": "",
    "takeaway": "Align software architecture directly with business domain boundaries during system design discussions."
  },
  {
    "id": "p142",
    "number": 142,
    "title": "My decision was driven by data rather than intuition.",
    "hindi": "मेरा फैसला व्यक्तिगत अनुमान के बजाय डेटा और आंकड़ों पर आधारित था।",
    "whenToUse": "Use this when describing how you resolved an architecture dispute, selected a framework, or fixed a performance bottleneck based on benchmark testing and telemetry.",
    "example": "Behavioral Interview: \"Instead of guessing why the API was lagging, my decision to replace the ORM was driven by data rather than intuition after running profiler benchmarks.\"",
    "tip": "Data-driven decision making is a crucial trait for senior engineering hires. It shows analytical discipline and objectivity.",
    "upgrade": "* Normal: I didn't guess the fix, I tested metrics to decide what to change. * Executive: \"My decision to optimize database indexing was driven by data rather than intuition.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"My decision to scale horizontally was driven by data rather than intuition.\"",
    "exercise": "",
    "takeaway": "Demonstrate analytical rigor by basing technical choices on concrete metrics and profiler data."
  },
  {
    "id": "p143",
    "number": 143,
    "title": "I ensured backward compatibility during...",
    "hindi": "मैंने इस बदलाव के दौरान पुराने वर्जन के साथ संगतता (बैकवर्ड कंपैटिबिलिटी) बनाए रखी...",
    "whenToUse": "Use this when describing how you refactored APIs, database schemas, or microservices without breaking existing clients or mobile apps.",
    "example": "Technical Experience Walkthrough: \"While upgrading our REST endpoints to v2, I ensured backward compatibility during the transition period using API deprecation headers.\"",
    "tip": "Proves production awareness. Good developers build new features; great developers build new features without crashing existing production consumers.",
    "upgrade": "* Normal: I made sure old apps didn't break when I updated the API. * Executive: \"I ensured backward compatibility during the schema migration to prevent client service interruptions.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say with conviction: \"I ensured backward compatibility during our platform refactoring.\"",
    "exercise": "",
    "takeaway": "Highlight backward compatibility to prove your respect for live production stability."
  },
  {
    "id": "p144",
    "number": 144,
    "title": "I helped foster consensus among stakeholders.",
    "hindi": "मैंने हितधारकों (स्टेकहोल्डर्स) के बीच आम सहमति बनाने में मदद की।",
    "whenToUse": "Use this when answering questions about conflict resolution, architectural debates, or aligning competing priorities between technical and business teams.",
    "example": "Behavioral Scenario: \"When the security team and product team clashed on authentication requirements, I helped foster consensus by proposing a phased multi-factor rollout.\"",
    "tip": "Demonstrates high diplomacy and leadership maturity. It shows you can unite disagreeing teams behind a shared execution path.",
    "upgrade": "* Normal: I made both teams stop arguing and agree on a middle path. * Executive: \"I helped foster consensus among stakeholders by presenting data-backed compromise scenarios.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"I helped foster consensus among stakeholders regarding our release schedule.\"",
    "exercise": "",
    "takeaway": "Show diplomatic leadership by guiding disagreeing teams toward actionable consensus."
  },
  {
    "id": "p145",
    "number": 145,
    "title": "I established automated guardrails to...",
    "hindi": "मैंने स्वचलित नियम और सुरक्षा चक्र (ऑटोमेटेड गार्डरेल्स) स्थापित किए ताकि...",
    "whenToUse": "Use this when explaining how you implemented automated linter rules, security scans, CI/CD checks, or unit test coverage gates to prevent manual human errors.",
    "example": "CI/CD Pipeline Discussion: \"To prevent bad code from hitting staging, I established automated guardrails including Static Analysis (SAST) and mandatory 80% code coverage checks.\"",
    "tip": "Showcases modern DevOps thinking—replacing manual gatekeeping with automated, resilient processes that protect release quality.",
    "upgrade": "* Normal: I set up automatic tools that block bad code before merging. * Executive: \"I established automated guardrails to enforce code quality and compliance standards in our repository.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say proudly: \"I established automated guardrails to streamline our pull request reviews.\"",
    "exercise": "",
    "takeaway": "Position automated guardrails as the ultimate solution for scale and quality assurance."
  },
  {
    "id": "p146",
    "number": 146,
    "title": "I conducted rigorous root-cause analysis.",
    "hindi": "मैंने गहन कारण-विश्लेषण (रूट-कॉज एनालिसिस / RCA) किया।",
    "whenToUse": "Use this when explaining how you diagnosed a complex, intermittent production bug or outage using logging, tracing, and systematic testing.",
    "example": "Incident Management Question: \"Following the memory leak incident, I conducted rigorous root-cause analysis using heap dumps to trace the unclosed resource connections.\"",
    "tip": "Shows that you don't just apply superficial \"band-aid\" quick fixes, but dig deep to eliminate problems permanently at the source.",
    "upgrade": "* Normal: I checked logs and memory dumps deeply to find the real bug reason. * Executive: \"I conducted rigorous root-cause analysis to identify and eliminate system instability factors.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say calmly and with focus: \"I conducted rigorous root-cause analysis to prevent bug recurrence in production.\"",
    "exercise": "",
    "takeaway": "Demonstrate deep problem-solving discipline through thorough root-cause analysis."
  },
  {
    "id": "p147",
    "number": 147,
    "title": "I balanced immediate deliverables with long-term debt.",
    "hindi": "मैंने तात्कालिक डिलिवरेबल्स और दीर्घकालिक तकनीकी कर्ज (टेक्निकल डेट) के बीच संतुलन बनाया।",
    "whenToUse": "Use this when describing how you managed tight feature release deadlines while systematically allocating time for refactoring and cleanup.",
    "example": "Project Management Question: \"During our fast-paced release cycle, I balanced immediate deliverables with long-term debt by reserving 20% of each sprint for code refactoring.\"",
    "tip": "Demonstrates senior engineering wisdom—understanding that pushing short-term features at the cost of infinite technical debt eventually halts project velocity.",
    "upgrade": "* Normal: I delivered client features fast while fixing bad old code gradually. * Executive: \"I balanced immediate deliverables with long-term technical debt reduction to maintain platform sustainability.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with steady authority: \"I balanced immediate deliverables with long-term technical debt management.\"",
    "exercise": "",
    "takeaway": "Highlight your ability to balance short-term release demands with long-term code health."
  },
  {
    "id": "p148",
    "number": 148,
    "title": "I actively mentored junior engineers to...",
    "hindi": "मैंने कनिष्ठ इंजीनियरों (जूनियर डेवलपर्स) का सक्रिय रूप से मार्गदर्शन किया ताकि...",
    "whenToUse": "Use this in senior or lead interviews to demonstrate your contribution to team growth, onboarding, and talent development.",
    "example": "Leadership Assessment Answer: \"I actively mentored junior engineers to conduct effective code reviews, write unit tests, and navigate our microservices ecosystem.\"",
    "tip": "Technical leads are judged on how effectively they force-multiply others. Mentoring proves you lift the capability of the entire squad.",
    "upgrade": "* Normal: I taught junior programmers in my team how to write better code. * Executive: \"I actively mentored junior engineers to accelerate their technical onboarding and delivery independence.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say warmly: \"I actively mentored junior engineers on architecture best practices.\"",
    "exercise": "",
    "takeaway": "Position mentorship as a force multiplier that raises overall team performance."
  },
  {
    "id": "p149",
    "number": 149,
    "title": "I aligned the engineering roadmap with business priorities.",
    "hindi": "मैंने इंजीनियरिंग रोडमैप को व्यावसायिक प्राथमिकताओं के साथ जोड़ा।",
    "whenToUse": "Use this when interviewing for Lead, Engineering Manager, or Architect roles to show that your tech strategy directly supports corporate goals.",
    "example": "Strategic Alignment Answer: \"In my last role, I aligned the engineering roadmap with business priorities by focusing our Q3 sprints on latency reduction for peak holiday sales.\"",
    "tip": "Execs don't fund technology for its own sake—they fund tech that drives business outcomes. This phrase shows top-tier strategic alignment.",
    "upgrade": "* Normal: I planned tech work according to what the business wanted to sell. * Executive: \"I aligned the engineering roadmap with business priorities to maximize return on investment.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with strong authority: \"I aligned the engineering roadmap with business priorities to accelerate revenue growth.\"",
    "exercise": "",
    "takeaway": "Connect technical roadmaps explicitly to business growth and strategic objectives."
  },
  {
    "id": "p150",
    "number": 150,
    "title": "I am looking to leverage my expertise in...",
    "hindi": "मैं इस क्षेत्र में अपने अनुभव और विशेषज्ञता का उपयोग करने के लिए उत्सुक हूँ...",
    "whenToUse": "Use this during your introductory pitch or closing remarks to summarize how your technical background fits the hiring company's needs.",
    "example": "Interview Elevator Pitch: \"I am looking to leverage my expertise in cloud automation and microservices architecture to help your team scale its fintech platform.\"",
    "tip": "Concludes your interview positioning on a high note by linking your past expertise directly to the future value you will bring to their engineering org.",
    "upgrade": "* Normal: I want to use my skills in Python and cloud to help your project. * Executive: \"I am looking to leverage my expertise in distributed systems to drive your platform's reliability goals.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say with quiet confidence: \"I am looking to leverage my expertise in data pipelines to drive technical innovation here.\"",
    "exercise": "",
    "takeaway": "End interview pitches by clearly stating how your expertise will solve the hiring team's core challenges."
  },
  {
    "id": "p151",
    "number": 151,
    "title": "To translate this into business impact...",
    "hindi": "इस तकनीकी बात को व्यावसायिक प्रभाव (बिजनेस इम्पेक्ट) के रूप में समझें तो...",
    "whenToUse": "Use this when explaining complex engineering metrics, code refactoring, or infrastructure investments to non-technical stakeholders, clients, or product leads.",
    "example": "Client Stakeholders Call: \"We reduced our API response latency from 800ms to 120ms. To translate this into business impact, this will decrease checkout drop-off rates by roughly 15%.\"",
    "tip": "Business leaders don't measure success in lines of code or latency ms—they measure revenue, churn, and risk. Bridge that gap directly.",
    "upgrade": "* Normal: This speed update will make the app faster for users. * Executive: \"To translate this into business impact, this optimization directly improves user conversion and retention.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud 3 times: \"To translate this into business impact, automating this pipeline saves 20 engineering hours every sprint.\"",
    "exercise": "",
    "takeaway": "Translate technical achievements into business metrics to win executive buy-in."
  },
  {
    "id": "p152",
    "number": 152,
    "title": "What is the key business driver behind...?",
    "hindi": "इस अनुरोध / फीचर के पीछे मुख्य व्यावसायिक कारण (ड्राइवर) क्या है?",
    "whenToUse": "Use this when product managers or clients request a feature that seems overly complex, unexpected, or counterproductive to your current engineering roadmap.",
    "example": "Product Requirements Sync: \"Before we scope this custom export module, what is the key business driver behind this requirement?\"",
    "tip": "Prevents you from blindly building unnecessary technical complexity. It forces stakeholders to clarify the commercial value before engineers write code.",
    "upgrade": "* Normal: Why do you want us to build this strange feature? * Executive: \"What is the key business driver behind this deadline shift?\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"What is the key business driver behind prioritizing this integration for Q3?\"",
    "exercise": "",
    "takeaway": "Uncover core business motivations before committing engineering resources to complex requests."
  },
  {
    "id": "p153",
    "number": 153,
    "title": "Let's align on success criteria.",
    "hindi": "चलिए सफलता के मापदंडों (सक्सेस क्राइटेरिया) पर अपनी सहमति बना लेते हैं।",
    "whenToUse": "Use this at the start of a cross-functional project or UAT (User Acceptance Testing) phase to define exactly what \"done\" looks like for all teams involved.",
    "example": "Project Kickoff Sync: \"Before we start user acceptance testing, let's align on success criteria for system throughput and error rates.\"",
    "tip": "Prevents post-delivery arguments. Establishing explicit success criteria upfront stops scope creep and moving goalposts.",
    "upgrade": "* Normal: How will we know if this project is completed successfully? * Executive: \"Let's align on success criteria before finalizing the project charter.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say with conviction: \"Let's align on success criteria for this client migration project.\"",
    "exercise": "",
    "takeaway": "Define measurable success criteria early to ensure cross-functional alignment upon project delivery."
  },
  {
    "id": "p154",
    "number": 154,
    "title": "We need to manage stakeholder expectations.",
    "hindi": "हमें हितधारकों (स्टेकहोल्डर्स) की उम्मीदों को सही तरीके से संतुलित/नियंत्रित करने की आवश्यकता है।",
    "whenToUse": "Use this internally with your team or product leads when a client or executive expects unrealistic delivery dates or feature capabilities.",
    "example": "Internal Planning Sync: \"Given our current backend dependencies, we need to manage stakeholder expectations regarding the Q3 release timeline.\"",
    "tip": "Over-promising and under-delivering destroys client trust. Managing expectations proactively protects team credibility and prevents burnout.",
    "upgrade": "* Normal: The client wants too much too quickly, we must stop them. * Executive: \"We need to manage stakeholder expectations regarding our current resource capacity.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say firmly: \"We need to manage stakeholder expectations around our phase-one deliverables.\"",
    "exercise": "",
    "takeaway": "Proactively calibrate client and management expectations to maintain project credibility."
  },
  {
    "id": "p155",
    "number": 155,
    "title": "To ensure seamless adoption...",
    "hindi": "नये सिस्टम को उपयोगकर्ताओं द्वारा बिना किसी परेशानी के अपनाने (अडॉप्शन) को सुनिश्चित करने के लिए...",
    "whenToUse": "Use this when discussing training sessions, documentation, onboarding flows, or change management for a new software feature.",
    "example": "Release Readiness Call: \"To ensure seamless adoption of the new CRM portal, we have scheduled three interactive training workshops for the sales team.\"",
    "tip": "Building great software is only half the battle; ensuring non-technical users can actually use it determines true project success.",
    "upgrade": "* Normal: So users don't get confused when using the new app... * Executive: \"To ensure seamless adoption, we are deploying intuitive in-app onboarding guides.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say aloud: \"To ensure seamless adoption, let's provide comprehensive user documentation.\"",
    "exercise": "",
    "takeaway": "Highlight user onboarding and adoption strategies as integral components of technical delivery."
  },
  {
    "id": "p156",
    "number": 156,
    "title": "Let's establish a single point of contact.",
    "hindi": "चलिए संवाद और समन्वय के लिए एक मुख्य व्यक्ति (सिंगल प्वाइंट ऑफ कांटेक्ट / SPOC) तय कर लेते हैं।",
    "whenToUse": "Use this when starting multi-team or vendor integrations to prevent chaotic, fragmented communication across multiple Slack threads or emails.",
    "example": "Vendor Integration Kickoff: \"To streamline communications during integration, let's establish a single point of contact on both engineering teams.\"",
    "tip": "Eliminates game-of-telephone confusion and ensures critical architectural updates reach the right decision-makers instantly.",
    "upgrade": "* Normal: Assign one person from your side to talk to one person on my side. * Executive: \"Let's establish a single point of contact for all technical escalations.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say clearly: \"Let's establish a single point of contact for handling production bugs.\"",
    "exercise": "",
    "takeaway": "Designate single points of contact (SPOCs) to maintain clean, authoritative communication channels."
  },
  {
    "id": "p157",
    "number": 157,
    "title": "From a user experience standpoint...",
    "hindi": "उपयोगकर्ता अनुभव (यूज़र एक्सपीरियंस / UX) के दृष्टिकोण से देखा जाए तो...",
    "whenToUse": "Use this during cross-functional design reviews to argue for API speed, low page loading latency, or simplified workflow steps.",
    "example": "UX & Engineering Sync: \"From a user experience standpoint, requiring three authentication steps on mobile creates unnecessary friction.\"",
    "tip": "Demonstrates customer-centric thinking. It shows you care about how real human beings interact with your system.",
    "upgrade": "* Normal: The screen layout looks confusing and hard for normal people. * Executive: \"From a user experience standpoint, we must optimize our initial page render speed.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say smoothly: \"From a user experience standpoint, this error message should be clearer.\"",
    "exercise": "",
    "takeaway": "Evaluate technical decisions through the lens of end-user experience."
  },
  {
    "id": "p158",
    "number": 158,
    "title": "We need to demystify this process for...",
    "hindi": "हमें इस प्रक्रिया/तकनीकी जटिलता को दूसरों के लिए आसान और स्पष्ट बनाने की आवश्यकता है...",
    "whenToUse": "Use this when explaining complicated backend architectures, deployment steps, or compliance flows to non-technical partners or business clients.",
    "example": "All-Hands Presentation: \"In today's sync, we need to demystify our automated data pipeline process for the marketing analytics team.\"",
    "tip": "Great tech leaders don't hide behind jargon—they simplify complex ideas so everyone can understand and collaborate effectively.",
    "upgrade": "* Normal: We should explain this confusing tech stuff in simple terms. * Executive: \"We need to demystify our cloud migration roadmap for executive stakeholders.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with quiet confidence: \"We need to demystify our security protocols for non-technical clients.\"",
    "exercise": "",
    "takeaway": "Demystify technical complexity to build trust with non-engineering stakeholders."
  },
  {
    "id": "p159",
    "number": 159,
    "title": "Let's take a consultative approach.",
    "hindi": "चलिए केवल आदेश मानने के बजाय एक सलाहकार / एक्सपर्ट का दृष्टिकोण (कंसल्टेटिव अप्रोच) अपनाते हैं।",
    "whenToUse": "Use this when dealing with client requests—offering strategic guidance and better alternatives rather than blindly accepting bad specifications.",
    "example": "Client Strategy Call: \"Rather than just building what was initially requested, let's take a consultative approach and offer a serverless architecture option.\"",
    "tip": "Positions you and your team as trusted business partners rather than just low-level feature executors.",
    "upgrade": "* Normal: Let's give them advice on what is actually good for them. * Executive: \"Let's take a consultative approach to guide their digital transformation journey.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"Let's take a consultative approach during our technical discovery phase.\"",
    "exercise": "",
    "takeaway": "Act as a trusted strategic consultant to provide higher value to business clients."
  },
  {
    "id": "p160",
    "number": 160,
    "title": "This fulfills the functional requirement, but...",
    "hindi": "यह कार्यत्मक आवश्यकता (फंक्शनल रिक्वायरमेंट) को तो पूरा करता है, लेकिन...",
    "whenToUse": "Use this when a feature works logically, but fails non-functional aspects like performance, scalability, security, or maintainability.",
    "example": "Architecture Review: \"This script fulfills the functional requirement of processing files, but it lacks the scalability needed for enterprise file sizes.\"",
    "tip": "Distinguishes junior code-writers from senior system architects who balance functional behavior with long-term platform resilience.",
    "upgrade": "* Normal: The code works fine, but it is too slow for production. * Executive: \"This fulfills the functional requirement, but we must evaluate non-functional performance benchmarks.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with analytical precision: \"This fulfills the functional requirement, but we need to address security compliance.\"",
    "exercise": "",
    "takeaway": "Distinguish between basic functional completeness and non-functional engineering standards. Whenever you are ready to proceed to Phrases 161–170 of"
  },
  {
    "id": "p161",
    "number": 161,
    "title": "We are bridging the gap between...",
    "hindi": "हम दो अलग-अलग विभागों/प्रणालियों के बीच की दूरी को मिटा रहे हैं...",
    "whenToUse": "Use this when explaining your role or a project's purpose in connecting technical execution with business operations or creative teams.",
    "example": "Quarterly Town Hall: \"With this automated reporting dashboard, we are bridging the gap between core engineering telemetry and business analytics.\"",
    "tip": "Framing work as \"bridging gaps\" presents you as a unifying, high-value collaborator who breaks down organizational silos.",
    "upgrade": "* Normal: We are making software that helps technical and business teams work together. * Executive: \"We are bridging the gap between legacy operations and modern cloud architecture.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud 3 times: \"We are bridging the gap between customer feedback and our technical roadmap.\"",
    "exercise": "",
    "takeaway": "Highlight how your initiatives connect disparate teams and systems."
  },
  {
    "id": "p162",
    "number": 162,
    "title": "To ensure commercial viability...",
    "hindi": "व्यावसायिक सफलता और वित्तीय लाभ सुनिश्चित करने के लिए...",
    "whenToUse": "Use this when discussing cloud cost optimization, licensing choices, or feature prioritization with product leads and executives.",
    "example": "Architecture Review: \"To ensure commercial viability, we chose serverless functions over dedicated instance clusters to lower our baseline monthly spend.\"",
    "tip": "Shows that you think like a business owner, balancing technical elegance with real-world financial sustainability.",
    "upgrade": "* Normal: We chose this cloud tool so we don't spend too much money every month. * Executive: \"To ensure commercial viability, we are optimizing our infrastructure consumption models.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"To ensure commercial viability, let's re-evaluate our third-party API licensing costs.\"",
    "exercise": "",
    "takeaway": "Align infrastructure choices directly with financial and commercial sustainability."
  },
  {
    "id": "p163",
    "number": 163,
    "title": "Let's establish a feedback loop with...",
    "hindi": "चलिए उनके साथ एक निरंतर फीडबैक और प्रतिक्रिया प्रणाली स्थापित करते हैं।",
    "whenToUse": "Use this when initiating ongoing communication with end-users, QA leads, or client pilot groups during software rollouts.",
    "example": "Product Strategy Sync: \"As we roll out the beta portal, let's establish a feedback loop with power users to identify usability friction early.\"",
    "tip": "Iterative feedback loops prevent massive, late-stage surprises and ensure the final software matches actual user expectations.",
    "upgrade": "* Normal: Let's keep taking feedback from users while they test the app. * Executive: \"Let's establish a structured feedback loop with client stakeholders throughout the pilot phase.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say with conviction: \"Let's establish a feedback loop with the operations team during post-launch.\"",
    "exercise": "",
    "takeaway": "Build explicit feedback channels to refine solutions continuously during implementation."
  },
  {
    "id": "p164",
    "number": 164,
    "title": "We need to mitigate client-side friction.",
    "hindi": "हमें ग्राहकों/उपयोगकर्ताओं के स्तर पर आने वाली बाधाओं और झंझटों को कम करने की आवश्यकता है।",
    "whenToUse": "Use this when arguing for simplified authentication, faster page load times, or streamlined UI workflows in product calls.",
    "example": "Sprint Planning Call: \"By consolidating these four input forms into a single step, we need to mitigate client-side friction during user onboarding.\"",
    "tip": "Focusing on removing customer friction unites design, engineering, and business teams around a shared, user-first goal.",
    "upgrade": "* Normal: We should make the app screen easier so users don't struggle. * Executive: \"We need to mitigate client-side friction across our checkout funnel.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say firmly: \"We need to mitigate client-side friction to improve overall feature conversion.\"",
    "exercise": "",
    "takeaway": "Champion friction reduction to directly improve user experience and satisfaction."
  },
  {
    "id": "p165",
    "number": 165,
    "title": "In the spirit of full transparency...",
    "hindi": "पूरी पारदर्शिता और ईमानदारी को बनाए रखते हुए...",
    "whenToUse": "Use this when delivering tough news to clients or leadership, such as a missed target date, technical constraint, or production bug.",
    "example": "Client Update Call: \"In the spirit of full transparency, the legacy database migration will require an additional 48 hours to validate data integrity.\"",
    "tip": "Honesty builds long-term trust. Delivering bad news upfront with transparency is always preferred over making cover-ups or excuses.",
    "upgrade": "* Normal: Honestly speaking, we have a delay in our work schedule. * Executive: \"In the spirit of full transparency, we encountered an edge-case defect during security testing.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say with steady, calm authority: \"In the spirit of full transparency, let's review our current technical debt metrics.\"",
    "exercise": "",
    "takeaway": "Use transparent communication to build credibility when delivering difficult updates."
  },
  {
    "id": "p166",
    "number": 166,
    "title": "Let's co-create the solution with...",
    "hindi": "चलिए केवल खुद बनाने के बजाय उनके साथ मिलकर इस समाधान को तैयार करते हैं।",
    "whenToUse": "Use this when inviting clients, cross-functional partners, or end-users into technical discovery sessions to build software collaboratively.",
    "example": "Discovery Kickoff: \"Rather than delivering a finished specification, let's co-create the solution with the finance operations team.\"",
    "tip": "Co-creation fosters strong psychological ownership among business users, making software rollouts significantly smoother.",
    "upgrade": "* Normal: Let's sit with the finance team and design this tool together. * Executive: \"Let's co-create the solution with business domain experts to ensure full operational alignment.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say warm and inviting: \"Let's co-create the solution with our key account managers.\"",
    "exercise": "",
    "takeaway": "Collaborate directly with users during design to guarantee business buy-in."
  },
  {
    "id": "p167",
    "number": 167,
    "title": "This aligns with our joint business objectives.",
    "hindi": "यह हमारे साझा व्यावसायिक उद्देश्यों और लक्ष्यों के अनुकूल है।",
    "whenToUse": "Use this in vendor negotiation calls or multi-company partnership meetings to reinforce shared value and mutual success.",
    "example": "Partnership Sync: \"Standardizing our shared API contracts benefits both organizations and aligns with our joint business objectives for Q4.\"",
    "tip": "Reminding external partners or clients of shared goals keeps conversations collaborative rather than adversarial during tough discussions.",
    "upgrade": "* Normal: This idea is good for both our companies' goals. * Executive: \"This technical integration directly aligns with our joint business objectives.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"This roadmap adjustment aligns with our joint business objectives.\"",
    "exercise": "",
    "takeaway": "Frame technical initiatives around shared commercial goals when speaking to external partners."
  },
  {
    "id": "p168",
    "number": 168,
    "title": "We are operationalizing user feedback.",
    "hindi": "हम उपयोगकर्ताओं से मिले सुझावों को वास्तविक कार्यप्रणाली में लागू कर रहे हैं।",
    "whenToUse": "Use this when explaining how customer bug reports, feature requests, or survey results are being turned into active sprint tasks.",
    "example": "Sprint Review Call: \"In this release, we are operationalizing user feedback by introducing one-click authentication and automated session refreshes.\"",
    "tip": "Proves to clients and product leads that user feedback isn't getting lost in a backlog, but actively driving product updates.",
    "upgrade": "* Normal: We listened to user complaints and made updates in this sprint. * Executive: \"We are operationalizing user feedback into our core product backlog.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say proudly: \"We are operationalizing user feedback to refine our application interface.\"",
    "exercise": "",
    "takeaway": "Demonstrate customer responsiveness by actively operationalizing user inputs into engineering tasks."
  },
  {
    "id": "p169",
    "number": 169,
    "title": "Let's contextualize these metrics.",
    "hindi": "चलिए इन आंकड़ों/मीट्रिक्स को सही संदर्भ (कॉन्टेक्स्ट) में रखकर समझते हैं।",
    "whenToUse": "Use this when stakeholders misinterpret telemetry, crash reports, or performance graphs without understanding the underlying background factors.",
    "example": "Executive Dashboard Review: \"While CPU usage spiked to 85%, let's contextualize these metrics—it occurred during our scheduled, isolated database backup window.\"",
    "tip": "Prevents unnecessary management panic. Raw data without context leads to wrong conclusions; your job is to explain the full picture.",
    "upgrade": "* Normal: Don't worry about the big graph spike, let me explain why it happened. * Executive: \"Let's contextualize these performance metrics against our peak traffic baselines.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"Let's contextualize these error rates against total transaction volume.\"",
    "exercise": "",
    "takeaway": "Provide technical context around metrics to prevent misinterpretation by non-technical leadership."
  },
  {
    "id": "p170",
    "number": 170,
    "title": "We aim to deliver value incrementally.",
    "hindi": "हमारा लक्ष्य धीरे-धीरे और लगातार (किश्तों में) वैल्यू प्रदान करना है।",
    "whenToUse": "Use this when explaining Agile development philosophies or phased release schedules to clients who expect everything built all at once.",
    "example": "Client Roadmap Meeting: \"Rather than waiting six months for a monolithic release, we aim to deliver value incrementally starting with core authentication in Sprint 2.\"",
    "tip": "Helps transition clients away from risky \"Big Bang\" waterfall deliveries toward fast, iterative value delivery.",
    "upgrade": "* Normal: We will give you small updates every two weeks instead of waiting six months. * Executive: \"We aim to deliver value incrementally through iterative two-week release cycles.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say with quiet confidence: \"We aim to deliver value incrementally to reduce operational deployment risk.\"",
    "exercise": "",
    "takeaway": "Promote incremental delivery to manage risk and provide steady value to client stakeholders."
  },
  {
    "id": "p171",
    "number": 171,
    "title": "I hear your perspective, but let me outline the technical risk...",
    "hindi": "मैं आपके दृष्टिकोण को समझता/समझती हूँ, लेकिन मुझे इसमें शामिल तकनीकी जोखिमों को रेखांकित करने दें...",
    "whenToUse": "Use this when a stakeholder or manager insists on cutting corners or skipping tests to meet a deadline, allowing you to push back diplomatically.",
    "example": "Sprint Scope Negotiation: \"I hear your perspective on releasing early, but let me outline the technical risk of skipping regression testing on our payment module.\"",
    "tip": "This acknowledges the other person's priority first before redirecting their attention to concrete technical consequences.",
    "upgrade": "* Normal: You are wrong to rush this because the code will break. * Executive: \"I hear your perspective, but let me outline the technical risk to platform stability.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud 3 times: \"I hear your perspective, but let me outline the technical risk of bypassing code reviews.\"",
    "exercise": "",
    "takeaway": "Acknowledge stakeholder priorities before presenting data-backed technical risks."
  },
  {
    "id": "p172",
    "number": 172,
    "title": "If we prioritize X, we will need to defer Y.",
    "hindi": "यदि हम X को प्राथमिकता देते हैं, तो हमें Y को स्थगित करना होगा।",
    "whenToUse": "Use this during sprint planning or scope changes when asked to take on a new feature without adding more time or developers.",
    "example": "Product Scope Negotiation: \"If we prioritize adding the real-time notification engine for this release, we will need to defer the UI redesign to Sprint 14.\"",
    "tip": "Reinforces the law of trade-offs. It forces stakeholders to make a conscious choice rather than assuming engineering can absorb endless work.",
    "upgrade": "* Normal: If we do this new feature, we cannot finish the old task. * Executive: \"If we prioritize this emergency feature request, we will need to defer our planned refactoring deliverables.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"If we prioritize this hotfix today, we will need to defer the deployment sync.\"",
    "exercise": "",
    "takeaway": "Use the \"Trade-off Rule\" to protect engineering capacity from scope creep."
  },
  {
    "id": "p173",
    "number": 173,
    "title": "To meet that deadline, we would need to compromise on...",
    "hindi": "उस समय सीमा (डेडलाइन) को पूरा करने के लिए, हमें इस पहलू पर समझौता करना पड़ेगा...",
    "whenToUse": "Use this when leadership sets an aggressive deadline, forcing a transparent conversation about trade-offs in quality, scope, or testing.",
    "example": "Delivery Discussion: \"To meet that Friday deadline, we would need to compromise on non-functional load testing, which increases launch risk.\"",
    "tip": "Makes the cost of aggressive deadlines visible upfront so management takes ownership of the associated technical risk.",
    "upgrade": "* Normal: To finish fast we have to skip testing and write quick code. * Executive: \"To meet that compressed deadline, we would need to compromise on test coverage.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"To meet that deadline, we would need to compromise on initial documentation completeness.\"",
    "exercise": "",
    "takeaway": "Highlight necessary quality compromises explicitly before agreeing to aggressive timelines."
  },
  {
    "id": "p174",
    "number": 174,
    "title": "Let's find a middle ground that balances speed and quality.",
    "hindi": "चलिए एक ऐसा मध्य मार्ग खोजते हैं जो गति (स्पीड) और गुणवत्ता (क्वालिटी) के बीच संतुलन बनाए।",
    "whenToUse": "Use this during tense negotiations with business partners when trying to resolve deadlocks between fast delivery and engineering standards.",
    "example": "Architecture Alignment: \"Rather than an all-or-nothing approach, let's find a middle ground that balances speed and quality by releasing a core MVP first.\"",
    "tip": "Positions you as a collaborative problem solver who wants the business to succeed without burning down code quality.",
    "upgrade": "* Normal: Let's compromise between fast delivery and good code. * Executive: \"Let's find a middle ground that balances time-to-market speed and architectural quality.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say warmly: \"Let's find a middle ground that balances client expectations and development effort.\"",
    "exercise": "",
    "takeaway": "Propose balanced compromises to resolve deadlocks between business speed and code quality."
  },
  {
    "id": "p175",
    "number": 175,
    "title": "I strongly advise against...",
    "hindi": "मैं इसके खिलाफ कड़ी सलाह देता/देती हूँ...",
    "whenToUse": "Use this when a proposed decision poses a severe risk to production security, legal compliance, or system data integrity.",
    "example": "Security Strategy Session: \"I strongly advise against storing unencrypted access keys in the client-side configuration file.\"",
    "tip": "Serves as an authoritative warning. It signals to management that you are raising a major technical red flag.",
    "upgrade": "* Normal: Doing this is a very bad idea, don't do it. * Executive: \"I strongly advise against bypassing our established release verification steps.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with firm authority: \"I strongly advise against deploying schema changes without a validated backup.\"",
    "exercise": "",
    "takeaway": "Use strong warning language to protect systems from critical security or architectural risks."
  },
  {
    "id": "p176",
    "number": 176,
    "title": "Based on our current velocity, that timeline is unfeasible.",
    "hindi": "हमारी वर्तमान काम करने की गति (वेलोसिटी) के आधार पर, यह समय-सीमा अवास्तविक/असंभव है।",
    "whenToUse": "Use this when pushing back on impossible deadlines by grounding your argument in sprint data and historical velocity rather than personal opinion.",
    "example": "Sprint Commitment Sync: \"Based on our current velocity of 30 story points per sprint, that end-of-month target timeline is unfeasible.\"",
    "tip": "Data neutralizes emotion. When you cite team velocity metrics, managers cannot accuse you of simply \"being lazy.\"",
    "upgrade": "* Normal: We cannot finish this work so fast, it is impossible for our team. * Executive: \"Based on our current velocity, that delivery target is unfeasible without additional engineering resources.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say clearly and calmly: \"Based on our current velocity, completing all ten epics in Q3 is unfeasible.\"",
    "exercise": "",
    "takeaway": "Ground timeline pushbacks in objective team velocity and performance metrics."
  },
  {
    "id": "p177",
    "number": 177,
    "title": "Help me understand how this aligns with...",
    "hindi": "मुझे यह समझने में मदद करें कि यह हमारे मुख्य लक्ष्यों से कैसे मेल खाता है...",
    "whenToUse": "Use this as a polite, strategic pushback when someone suggests a distraction task or feature that strays from core sprint priorities.",
    "example": "Prioritization Discussion: \"Help me understand how building this custom admin theme aligns with our Q3 focus on backend security.\"",
    "tip": "Politely challenges low-value work without sounding defensive or argumentative. It forces the requestor to justify the task.",
    "upgrade": "* Normal: Why are we wasting time on this useless task right now? * Executive: \"Help me understand how this feature request aligns with our primary milestone goals.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with open curiosity: \"Help me understand how this schedule change aligns with our client SLA agreements.\"",
    "exercise": "",
    "takeaway": "Prompt requestors to justify distracting or low-priority tasks respectfully."
  },
  {
    "id": "p178",
    "number": 178,
    "title": "We need to separate critical requirements from nice-to-haves.",
    "hindi": "हमें अत्यंत आवश्यक आवश्यकताओं और 'हो जाए तो अच्छा है' (नाइस-टू-हैव) सुविधाओं को अलग करने की आवश्यकता है।",
    "whenToUse": "Use this during product scoping sessions when feature lists get bloated and risk delaying the core launch date.",
    "example": "Scope Pruning Call: \"To ensure an on-time release next month, we need to separate critical requirements from nice-to-haves.\"",
    "tip": "Essential for MVP (Minimum Viable Product) planning. It keeps engineering focused purely on core value drivers first.",
    "upgrade": "* Normal: Let's remove the extra unneeded features from this release list. * Executive: \"We need to separate critical requirements from nice-to-haves to protect our launch date.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say firmly: \"We need to separate critical requirements from nice-to-haves before sprint commitment.\"",
    "exercise": "",
    "takeaway": "Distinguish mandatory features from optional add-ons to safeguard delivery schedules."
  },
  {
    "id": "p179",
    "number": 179,
    "title": "I want to ensure we don't set a precedent for...",
    "hindi": "मैं यह सुनिश्चित करना चाहता/चाहती हूँ कि हम भविष्य के लिए गलत मिसाल न कायम करें...",
    "whenToUse": "Use this when pushing back against informal process bypasses, such as skipping code reviews, deploying directly to production, or working uncompensated weekends.",
    "example": "Process Governance Call: \"While this emergency fix is urgent, I want to ensure we don't set a precedent for skipping peer code reviews.\"",
    "tip": "Protects engineering standards over the long run. It reminds the team that temporary hacks often turn into permanent bad habits.",
    "upgrade": "* Normal: If we bypass rules today, people will keep doing it every time. * Executive: \"I want to ensure we don't set a precedent for bypassing production deployment protocols.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with steady authority: \"I want to ensure we don't set a precedent for taking undocumented requirements.\"",
    "exercise": "",
    "takeaway": "Prevent short-term rule bypasses from turning into permanent bad engineering habits."
  },
  {
    "id": "p180",
    "number": 180,
    "title": "Let's re-evaluate our options objectively.",
    "hindi": "चलिए अपने विकल्पों का बिना किसी पूर्वाग्रह के (वस्तुनिष्ठता से) पुनर्मूल्यांकन करते हैं।",
    "whenToUse": "Use this when team discussions turn emotional or biased toward a specific tool, tech stack, or vendor choice.",
    "example": "Tech Stack Debate: \"Since opinions are divided on Python vs. Node.js for this service, let's re-evaluate our options objectively using a feature scoring matrix.\"",
    "tip": "De-escalates personal tension by shifting the conversation back to logic, criteria, and structured evaluation matrices.",
    "upgrade": "* Normal: Stop arguing and let's check the facts again calmly. * Executive: \"Let's re-evaluate our options objectively against our performance and cost criteria.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say calmly: \"Let's re-evaluate our options objectively before committing to a vendor contract.\"",
    "exercise": "",
    "takeaway": "Cool down emotional team debates by returning to structured, objective evaluation criteria."
  },
  {
    "id": "p181",
    "number": 181,
    "title": "Let's separate the problem from the person.",
    "hindi": "चलिए व्यक्ति और समस्या को अलग-अलग करके देखते हैं।",
    "whenToUse": "Use this during tense post-mortems or heated debates when team members start assigning personal blame rather than addressing system or code failures.",
    "example": "Post-Mortem Review: \"Rather than focusing on who committed the broken build, let me remind everyone to separate the problem from the person so we can fix our pipeline checks.\"",
    "tip": "Essential for psychological safety. Reframing conflicts around processes instead of individuals prevents toxicity and builds trust.",
    "upgrade": "* Normal: Don't fight with each other, blame the bug not the developer. * Executive: \"Let's separate the problem from the person and focus on procedural improvements.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud 3 times: \"Let me encourage us all to separate the problem from the person as we review this incident.\"",
    "exercise": "",
    "takeaway": "Shift team focus away from individual fault and toward root system failures."
  },
  {
    "id": "p182",
    "number": 182,
    "title": "I am willing to compromise on X, provided that Y is guaranteed.",
    "hindi": "मैं X पर समझौता करने को तैयार हूँ, बशर्ते Y की गारंटी दी जाए।",
    "whenToUse": "Use this in scope or budget negotiations when you are open to giving up a non-critical demand only if a critical requirement is locked in.",
    "example": "Contract Negotiation Call: \"I am willing to compromise on the delivery timeline by two weeks, provided that dedicated QA resources are guaranteed for testing.\"",
    "tip": "Conditional concessions show flexibility while ensuring you don't get taken advantage of during technical negotiations.",
    "upgrade": "* Normal: I can give you extra time if you give me extra testers. * Executive: \"I am willing to compromise on release scope, provided that performance SLAs are guaranteed.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"I am willing to compromise on feature depth, provided that the release date is guaranteed.\"",
    "exercise": "",
    "takeaway": "Make conditional concessions to protect non-negotiable engineering priorities."
  },
  {
    "id": "p183",
    "number": 183,
    "title": "Let's examine the underlying assumptions.",
    "hindi": "चलिए उन अंतर्निहित मान्यताओं (असमप्शन्स) की जाँच करते हैं जिन पर हम विचार कर रहे हैं।",
    "whenToUse": "Use this when a project estimate or solution is based on untested theories, unverified vendor claims, or outdated user data.",
    "example": "Architecture Review: \"Before we commit to this scaling design, let me suggest we examine the underlying assumptions regarding peak concurrent user volume.\"",
    "tip": "Prevents expensive engineering mistakes. Validating baseline assumptions upfront saves hundreds of wasted development hours.",
    "upgrade": "* Normal: Are we sure our initial guesses for this project are actually correct? * Executive: \"Let's examine the underlying assumptions behind this cost projection.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"Let's examine the underlying assumptions before finalizing our database choice.\"",
    "exercise": "",
    "takeaway": "Challenge baseline assumptions early to prevent architectural oversights."
  },
  {
    "id": "p184",
    "number": 184,
    "title": "I want to prevent a single point of failure.",
    "hindi": "मैं किसी भी एक विफलता बिंदु (सिंगल प्वाइंट ऑफ फेलियर) को बनने से रोकना चाहता/चाहती हूँ।",
    "whenToUse": "Use this when pushing back against architectures with no redundancy, or team setups where only one engineer knows how a critical system works.",
    "example": "Resource Allocation Sync: \"I want to prevent a single point of failure on our payment gateway integration, so let's cross-train two developers on this module.\"",
    "tip": "Applies to both code and people management. Eliminating single points of failure (SPOFs) demonstrates senior-level risk awareness.",
    "upgrade": "* Normal: We shouldn't rely on just one server or one person for this big task. * Executive: \"I want to prevent a single point of failure across our production infrastructure.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with steady authority: \"I want to prevent a single point of failure in our deployment pipeline.\"",
    "exercise": "",
    "takeaway": "Advocate for redundancy in both systems and human expertise to maintain operational resiliency."
  },
  {
    "id": "p185",
    "number": 185,
    "title": "Let's step back and re-anchor on our primary goal.",
    "hindi": "चलिए थोड़ा पीछे हटते हैं और अपने मुख्य लक्ष्य पर दोबारा ध्यान केंद्रित करते हैं।",
    "whenToUse": "Use this when a meeting gets derailed by minor technical edge cases, personal arguments, or irrelevant tangential features.",
    "example": "Planning Call: \"We've spent 20 minutes debating button colors—let's step back and re-anchor on our primary goal of releasing the core API today.\"",
    "tip": "A masterclass in meeting facilitation. It resets the room's energy and steers focus back toward high-value deliverables.",
    "upgrade": "* Normal: Stop talking about small details and remember what we came here to do. * Executive: \"Let's step back and re-anchor on our primary strategic outcome.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say calmly and assertively: \"Let's step back and re-anchor on our primary security requirements.\"",
    "exercise": "",
    "takeaway": "Re-anchor off-track discussions back to core business and technical priorities."
  },
  {
    "id": "p186",
    "number": 186,
    "title": "That approach may solve the symptom, but not the cause.",
    "hindi": "वह तरीका लक्षण (सिम्पटम) को तो ठीक कर सकता है, लेकिन मूल कारण को नहीं।",
    "whenToUse": "Use this when pushing back against \"quick hack\" fixes, like restarting a server automatically every night instead of fixing a memory leak.",
    "example": "Bug Triage Session: \"Increasing server RAM may solve the symptom temporarily, but it doesn't solve the cause of our memory leak.\"",
    "tip": "Highlights engineering maturity. Leaders appreciate developers who demand root-cause resolutions over superficial band-aids.",
    "upgrade": "* Normal: That quick fix is just temporary and won't fix the real problem. * Executive: \"That patch may solve the immediate symptom, but it leaves the underlying architectural defect unaddressed.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with analytical focus: \"That approach may solve the symptom, but not the root performance bottleneck.\"",
    "exercise": "",
    "takeaway": "Reject superficial quick fixes in favor of permanent root-cause solutions."
  },
  {
    "id": "p187",
    "number": 187,
    "title": "I am comfortable proceeding, provided we log this technical debt.",
    "hindi": "मैं आगे बढ़ने के लिए तैयार हूँ, बशर्ते हम इस तकनीकी कर्ज (टेक्निकल डेट) को सिस्टम में दर्ज करें।",
    "whenToUse": "Use this when agreeing to a quick workaround requested by management, on the explicit condition that a task is created to clean it up later.",
    "example": "Release Gate Review: \"I am comfortable proceeding with this manual script for Friday's launch, provided we log this technical debt in Jira for Sprint 12 cleanup.\"",
    "tip": "Balances business speed with engineering governance. It allows quick delivery without letting shortcuts get forgotten.",
    "upgrade": "* Normal: Okay I will write quick code now, but only if we promise to fix it later. * Executive: \"I am comfortable proceeding, provided we explicitly log this technical debt in our backlog.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say clearly: \"I am comfortable proceeding, provided we log this technical debt for our post-launch cleanup.\"",
    "exercise": "",
    "takeaway": "Accept short-term shortcuts only when accompanied by formal technical debt logging."
  },
  {
    "id": "p188",
    "number": 188,
    "title": "How do you propose we mitigate this risk?",
    "hindi": "आप इस जोखिम को कम/नियंत्रित करने के लिए क्या तरीका प्रस्तावित करते हैं?",
    "whenToUse": "Use this when someone presents a high-risk proposal or aggressive timeline, putting the responsibility back on them to offer a mitigation strategy.",
    "example": "Risk Review Call: \"If we deploy without full staging validation, how do you propose we mitigate the risk of data corruption in production?\"",
    "tip": "Flips the pressure back to the requestor respectfully. It forces them to think through consequences rather than making reckless demands.",
    "upgrade": "* Normal: What will you do if this risky decision breaks production? * Executive: \"If we bypass this review stage, how do you propose we mitigate operational risk?\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with calm curiosity: \"How do you propose we mitigate this downtime risk for existing users?\"",
    "exercise": "",
    "takeaway": "Require stakeholders to present concrete mitigation plans alongside high-risk proposals."
  },
  {
    "id": "p189",
    "number": 189,
    "title": "Let's avoid a race to the bottom on...",
    "hindi": "चलिए इस मामले में बिना सोचे-समझे गुणवत्ता या मानकों को कम करने से बचते हैं।",
    "whenToUse": "Use this when teams keep cutting quality, testing steps, or budget allocations to compete on speed or cost, risking eventual collapse.",
    "example": "Vendor & Architecture Strategy: \"While cost reduction is important, let's avoid a race to the bottom on system security and code quality.\"",
    "tip": "Protects fundamental quality standards. It reminds leadership that extreme cost or time-cutting eventually leads to catastrophic system failures.",
    "upgrade": "* Normal: We shouldn't keep lowering our standards just to make it cheaper and faster. * Executive: \"Let's avoid a race to the bottom on testing standards.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say firmly: \"Let's avoid a race to the bottom on engineering excellence.\"",
    "exercise": "",
    "takeaway": "Stand firm against continuous compromises that erode long-term technical quality."
  },
  {
    "id": "p190",
    "number": 190,
    "title": "I respect the urgency, but let's maintain our quality standards.",
    "hindi": "मैं इस काम की जल्दबाज़ी/आपात स्थिति का सम्मान करता/करती हूँ, लेकिन चलिए अपनी गुणवत्ता के मानकों को बनाए रखते हैं।",
    "whenToUse": "Use this as a go-to phrase when under pressure from clients or managers who panic and demand immediate, sloppy deployments.",
    "example": "Incident / Release Sync: \"I respect the urgency of this client request, but let's maintain our quality standards by running quick automated smoke tests first.\"",
    "tip": "Combines empathy for business pressure with unyielding professional integrity. It demonstrates composure under fire.",
    "upgrade": "* Normal: I know you are in a hurry, but I won't write bad code without testing. * Executive: \"I respect the urgency of the deadline, but let's maintain our code review standards.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with calm, unshakable confidence: \"I respect the urgency, but let's maintain our deployment security standards.\"",
    "exercise": "",
    "takeaway": "Pair empathy for business urgency with strict adherence to core engineering standards."
  },
  {
    "id": "p191",
    "number": 191,
    "title": "We are integrating Generative AI to optimize...",
    "hindi": "हम इस प्रक्रिया/कार्यप्रणाली को बेहतर बनाने के लिए जनरेटिव एआई (Generative AI) को जोड़ रहे हैं...",
    "whenToUse": "Use this when explaining to leadership or stakeholders how AI tools are being applied to speed up development, documentation, or client support.",
    "example": "Innovation Pitch: \"We are integrating Generative AI to optimize our test case generation and cut boilerplate documentation time by half.\"",
    "tip": "Framing AI as an optimization tool demonstrates forward-thinking technical leadership focused on practical productivity gains.",
    "upgrade": "* Normal: We are using AI tools to write documentation faster. * Executive: \"We are integrating Generative AI to optimize our software development lifecycle and developer throughput.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud 3 times: \"We are integrating Generative AI to optimize our code refactoring workflows.\"",
    "exercise": "",
    "takeaway": "Frame AI adoption around measurable operational optimization and developer efficiency."
  },
  {
    "id": "p192",
    "number": 192,
    "title": "We must guard against hallucination and bias in...",
    "hindi": "हमें इस प्रणाली में AI द्वारा गलत/काल्पनिक उत्तर (हैलुसिनेशन) और पूर्वाग्रह (बायस) देने से बचना होगा...",
    "whenToUse": "Use this during AI architecture reviews or client discussions to address data reliability and governance concerns when deploying LLM models.",
    "example": "AI Governance Call: \"When building our customer support bot, we must guard against hallucination and bias by implementing strict RAG validation pipelines.\"",
    "tip": "Highlighting AI risks upfront builds immense executive credibility, showing you understand both the hype and the technical pitfalls.",
    "upgrade": "* Normal: AI sometimes gives wrong fake answers so we need to be careful. * Executive: \"We must guard against hallucination and bias through domain-specific guardrails.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"We must guard against hallucination and bias when querying sensitive enterprise data.\"",
    "exercise": "",
    "takeaway": "Demonstrate AI maturity by addressing hallucination and data reliability risks proactively."
  },
  {
    "id": "p193",
    "number": 193,
    "title": "This workflow is ideal for Robotic Process Automation (RPA).",
    "hindi": "यह कार्यप्रणाली (वर्कफ़्लो) रोबोटिक प्रोसेस ऑटोमेशन (RPA) के लिए पूरी तरह से उपयुक्त है।",
    "whenToUse": "Use this when identifying repetitive, rule-based manual tasks (like data entry, Excel reconciliation, or invoice processing) that can be automated.",
    "example": "Automation Discovery Sync: \"Since this daily legacy report generation follows predictable rules, this workflow is ideal for Robotic Process Automation.\"",
    "tip": "Positions you as an efficiency expert who frees human workers from low-value, repetitive data manipulation.",
    "upgrade": "* Normal: This manual daily Excel job can be done easily by an automated bot script. * Executive: \"This high-volume back-office workflow is ideal for Robotic Process Automation to eliminate human error.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say smoothly: \"This workflow is ideal for Robotic Process Automation to streamline monthly reconciliations.\"",
    "exercise": "",
    "takeaway": "Target rule-based, repetitive manual processes for high-impact RPA implementation."
  },
  {
    "id": "p194",
    "number": 194,
    "title": "We are leveraging Retrieval-Augmented Generation (RAG) to...",
    "hindi": "हम अपनी निजी/आंतरिक जानकारी का सटीक उपयोग करने के लिए RAG तकनीक का लाभ उठा रहे हैं...",
    "whenToUse": "Use this in technical design calls when explaining how an enterprise LLM accesses company databases or internal Confluence pages securely without leaking data.",
    "example": "System Design Review: \"We are leveraging Retrieval-Augmented Generation (RAG) to ground the LLM's answers directly in our proprietary policy documents.\"",
    "tip": "Using precise modern architecture terms like RAG proves your technical expertise in current enterprise AI frameworks.",
    "upgrade": "* Normal: We are connecting the AI model to our internal data files for better answers. * Executive: \"We are leveraging Retrieval-Augmented Generation to ensure contextual accuracy and data governance.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with quiet authority: \"We are leveraging Retrieval-Augmented Generation to power our internal developer assistance bot.\"",
    "exercise": "",
    "takeaway": "Explain enterprise AI search capabilities clearly using RAG framework concepts."
  },
  {
    "id": "p195",
    "number": 195,
    "title": "Let's automate this end-to-end pipeline.",
    "hindi": "चलिए इस पूरी प्रक्रिया (एंड-टू-एंड पाइपलाइन) को शुरू से अंत तक स्वचलित (ऑटोमेट) करते हैं।",
    "whenToUse": "Use this when proposing full process automation across build deployments, data processing, or automated testing to remove all manual bottlenecks.",
    "example": "DevOps Strategy Call: \"Instead of running manual scripts between environments, let's automate this end-to-end pipeline using Power Automate and CI/CD triggers.\"",
    "tip": "Focusing on end-to-end scope ensures you eliminate hidden manual hand-offs between teams, maximizing efficiency.",
    "upgrade": "* Normal: Let's stop doing manual steps and make everything run automatically. * Executive: \"Let's automate this end-to-end pipeline to reduce human touchpoints and processing cycle times.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say firmly: \"Let's automate this end-to-end pipeline to accelerate our deployment cadence.\"",
    "exercise": "",
    "takeaway": "Eliminate manual intervention points by building complete end-to-end automation pipelines."
  },
  {
    "id": "p196",
    "number": 196,
    "title": "We need to ensure model interpretability.",
    "hindi": "हमें यह सुनिश्चित करना होगा कि AI मॉडल के फैसलों को समझा और स्पष्ट किया जा सके (मॉडल इंटरप्रेटेबिलिटी)।",
    "whenToUse": "Use this in machine learning or AI discussions when regulatory compliance or business users require transparent explanations for automated decisions.",
    "example": "Analytics Alignment: \"For our credit scoring algorithm, we need to ensure model interpretability to meet audit compliance standards.\"",
    "tip": "Reminds teams that \"black box\" AI models often fail enterprise adoption if business stakeholders cannot understand why a decision was made.",
    "upgrade": "* Normal: We need to know how the AI model calculated this prediction answer. * Executive: \"We need to ensure model interpretability to satisfy business risk and regulatory auditing.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"We need to ensure model interpretability before deploying this predictive engine to production.\"",
    "exercise": "",
    "takeaway": "Prioritize explainability and model interpretability to satisfy enterprise risk and audit compliance."
  },
  {
    "id": "p197",
    "number": 197,
    "title": "To achieve hyper-automation, we should combine...",
    "hindi": "हाइपर-ऑटोमेशन (व्यापक स्वचालन) हासिल करने के लिए, हमें इन तकनीकों को आपस में जोड़ना चाहिए...",
    "whenToUse": "Use this when pitching an advanced automation stack that combines AI, RPA, Power BI, and API integrations for enterprise-wide digital transformation.",
    "example": "Executive Pitch: \"To achieve hyper-automation, we should combine RPA for legacy UI interactions with GenAI for unstructured document processing.\"",
    "tip": "\"Hyper-automation\" is a top C-level buzzword. Using it positions your technical vision at the highest strategic level.",
    "upgrade": "* Normal: We can combine RPA bots and AI models to automate complex manual work. * Executive: \"To achieve hyper-automation, we are integrating workflow orchestration with intelligent document processing.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say proudly: \"To achieve hyper-automation, let's connect our cloud workflows with intelligent analytics.\"",
    "exercise": "",
    "takeaway": "Combine multiple emerging technologies to drive enterprise hyper-automation."
  },
  {
    "id": "p198",
    "number": 198,
    "title": "We must address the cold-start problem.",
    "hindi": "हमें शुरुआती डेटा की कमी (कोल्ड-स्टार्ट प्रॉब्लम) की समस्या को हल करना होगा।",
    "whenToUse": "Use this when discussing recommendation engines, AI models, or new database caching layers that lack sufficient historical data at initial launch.",
    "example": "AI Model Kickoff: \"Since we don't have historical user interactions for the new product catalog, we must address the cold-start problem using rule-based fallbacks.\"",
    "tip": "Shows deep technical insight into system bootstrapping, proving you plan for edge-case failure states before going live.",
    "upgrade": "* Normal: The new system won't have enough past data on day one to work properly. * Executive: \"We must address the cold-start problem through synthetic data pre-training.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with analytical focus: \"We must address the cold-start problem before launching our recommendation algorithm.\"",
    "exercise": "",
    "takeaway": "Plan explicit fallback mechanisms to overcome cold-start limitations in new systems."
  },
  {
    "id": "p199",
    "number": 199,
    "title": "Let's establish human-in-the-loop (HITL) validation.",
    "hindi": "चलिए इंसानी समीक्षा और सत्यापन (Human-in-the-Loop) की व्यवस्था शामिल करते हैं।",
    "whenToUse": "Use this when designing AI or automated workflows where edge cases or high-value transactions require human verification before final execution.",
    "example": "Process Architecture Call: \"For invoices exceeding $50,000 processed by our AI OCR tool, let's establish human-in-the-loop validation to ensure zero financial exposure.\"",
    "tip": "Balances aggressive automation velocity with strict enterprise risk management, building trust with executive stakeholders.",
    "upgrade": "* Normal: A real human person should double-check the AI output when risk is high. * Executive: \"Let's establish human-in-the-loop validation for all low-confidence model predictions.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"Let's establish human-in-the-loop validation to maintain strict data quality standards.\"",
    "exercise": "",
    "takeaway": "Use Human-in-the-Loop mechanisms to safeguard automated systems handling sensitive operations."
  },
  {
    "id": "p200",
    "number": 200,
    "title": "This technology will future-proof our platform.",
    "hindi": "यह तकनीक हमारे प्लेटफॉर्म को भविष्य की जरूरतों के लिए तैयार (फ्यूचर-प्रूफ) करेगी।",
    "whenToUse": "Use this in final closing arguments for technical proposals when justifying cloud migrations, API modernizations, or adopting modern scalable frameworks.",
    "example": "Steering Committee Presentation: \"Migrating our monolithic architecture to microservices and serverless infrastructure will future-proof our platform for the next decade.\"",
    "tip": "The ultimate executive pitch closer. Business leaders invest heavily in solutions that protect against future technical obsolescence.",
    "upgrade": "* Normal: Adopting this tech stack will stop our software from becoming old and broken later. * Executive: \"Investing in this modular architecture will future-proof our platform against rapid market changes.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with strong authority and quiet confidence: \"Adopting cloud-native architecture will future-proof our platform for scalable growth.\"",
    "exercise": "",
    "takeaway": "Position modern architectural investments as long-term business future-proofing."
  },
  {
    "id": "p201",
    "number": 201,
    "title": "Over the past performance cycle, my key achievements include...",
    "hindi": "पिछले प्रदर्शन चक्र (परफॉर्मन्स साइकिल) के दौरान, मेरी मुख्य उपलब्धियों में शामिल हैं...",
    "whenToUse": "Use this as a confident, structured opening line in your annual or mid-year performance review self-assessment and discussion with your manager.",
    "example": "Performance Review Opening: \"Over the past performance cycle, my key achievements include leading the payment gateway migration and reducing API latency by 35%.\"",
    "tip": "Sets a positive, value-focused tone for the appraisal conversation immediately, steering the focus onto concrete outcomes rather than daily routines.",
    "upgrade": "* Normal: In the last year I did a lot of work like fixing bugs and writing code. * Executive: \"Over the past performance cycle, my key achievements include driving cloud cost optimization and upgrading system throughput.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Read aloud 3 times: \"Over the past performance cycle, my key achievements include automating our regression test suite.\"",
    "exercise": "",
    "takeaway": "Kick off appraisal discussions by highlighting high-impact, measurable contributions."
  },
  {
    "id": "p202",
    "number": 202,
    "title": "I have consistently expanded my scope of impact by...",
    "hindi": "मैंने इस माध्यम से अपने काम के प्रभाव और जिम्मेदारी (स्कोप ऑफ़ इम्पैक्ट) का लगातार विस्तार किया है...",
    "whenToUse": "Use this when making the case for a promotion or senior title upgrade, showing that you are already operating at a higher organizational level.",
    "example": "Promotion Discussion: \"I have consistently expanded my scope of impact by mentoring junior engineers and leading cross-functional design reviews across squads.\"",
    "tip": "Promotions in tech are awarded for already performing at the next level. Highlighting \"expanded scope\" proves you are ready for the title.",
    "upgrade": "* Normal: I am doing more work than my job role requires, so I deserve a promotion. * Executive: \"I have consistently expanded my scope of impact by taking ownership of enterprise architecture standards.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"I have consistently expanded my scope of impact by driving team-wide DevOps adoption.\"",
    "exercise": "",
    "takeaway": "Demonstrate readiness for promotion by showing how your ownership and influence have naturally grown."
  },
  {
    "id": "p203",
    "number": 203,
    "title": "I am seeking constructive feedback on...",
    "hindi": "मैं इस विषय पर रचनात्मक प्रतिक्रिया और सुझाव (फीडबैक) चाहता/चाहती हूँ...",
    "whenToUse": "Use this during 1-on-1s or reviews to ask your manager for specific advice on professional blind spots or growth areas.",
    "example": "1-on-1 Review Sync: \"I am seeking constructive feedback on how I can present more effectively during executive steering committee meetings.\"",
    "tip": "Proactive self-improvement signals high emotional intelligence and maturity. Managers love leading employees who actively seek growth.",
    "upgrade": "* Normal: Tell me what bad things I am doing in my daily work. * Executive: \"I am seeking constructive feedback on my strategic prioritization and stakeholder management.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say thoughtfully: \"I am seeking constructive feedback on my technical presentation skills.\"",
    "exercise": "",
    "takeaway": "Actively solicit feedback on specific skills to drive your own professional development."
  },
  {
    "id": "p204",
    "number": 204,
    "title": "To support my long-term career progression, I would like to...",
    "hindi": "अपनी दीर्घकालिक करियर प्रगति का समर्थन करने के लिए, मैं यह कदम उठाना चाहता/चाहती हूँ...",
    "whenToUse": "Use this when pitching for high-value training budgets, cloud certifications, conference attendances, or stretch leadership assignments.",
    "example": "Career Planning Sync: \"To support my long-term career progression toward Tech Lead, I would like to complete the AWS Solutions Architect certification this quarter.\"",
    "tip": "Tying learning requests directly to your career progression plan makes it much easier for managers to approve training budgets.",
    "upgrade": "* Normal: I want the company to pay for my new cloud certification course. * Executive: \"To support my long-term career progression, I would like to lead our upcoming microservices refactoring project.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"To support my long-term career progression, I would like to take ownership of system performance benchmarks.\"",
    "exercise": "",
    "takeaway": "Frame requests for resources or assignments around long-term career progression."
  },
  {
    "id": "p205",
    "number": 205,
    "title": "I have proactively identified and addressed a capability gap in...",
    "hindi": "मैंने अपनी पहल से टीम/सिस्टम में क्षमता की कमी (कैपेबिलिटी गैप) को पहचाना और उसे दूर किया...",
    "whenToUse": "Use this during reviews to showcase self-driven initiatives, such as upskilling the team in AI tools or standardizing broken documentation.",
    "example": "Self-Assessment: \"I have proactively identified and addressed a capability gap in automated testing by holding weekly team upskilling sessions.\"",
    "tip": "Self-starters who fix team skill gaps without being prompted stand out as obvious leadership material during calibration sessions.",
    "upgrade": "* Normal: My team didn't know how to write automated tests so I taught them. * Executive: \"I have proactively identified and addressed a capability gap in our deployment automation pipeline.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say proudly: \"I have proactively identified and addressed a capability gap in our incident response workflow.\"",
    "exercise": "",
    "takeaway": "Highlight how you identify and solve organizational skill or process gaps on your own initiative."
  },
  {
    "id": "p206",
    "number": 206,
    "title": "My goal for the upcoming quarter is to focus on...",
    "hindi": "आने वाली तिमाही (क्वार्टर) के लिए मेरा लक्ष्य इस चीज़ पर ध्यान केंद्रित करना है...",
    "whenToUse": "Use this when setting OKRs (Objectives and Key Results) or goal agreements with your manager for the next performance cycle.",
    "example": "Goal Setting Session: \"My goal for the upcoming quarter is to focus on refactoring legacy database modules and improving sprint velocity by 15%.\"",
    "tip": "Keep your quarterly goals specific, measurable, and tied to business outcomes so your success is undeniable at review time.",
    "upgrade": "* Normal: Next quarter I will work on making the backend system better. * Executive: \"My goal for the upcoming quarter is to focus on reducing cloud infrastructure overhead.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say clearly: \"My goal for the upcoming quarter is to focus on mastering our new AI orchestration framework.\"",
    "exercise": "",
    "takeaway": "Set crisp, target-driven goals for every performance cycle."
  },
  {
    "id": "p207",
    "number": 207,
    "title": "I would like to discuss compensation alignment based on my deliverables.",
    "hindi": "मैं अपने उत्कृष्ट कार्य और परिणामों के आधार पर वेतन संरेखण (कंपंसेशन अलाइनमेंट) पर चर्चा करना चाहता/चाहती हूँ।",
    "whenToUse": "Use this as a professional, non-aggressive entry line to initiate a salary review or merit-raise discussion with your manager.",
    "example": "Compensation Discussion: \"Given my expanded scope and project outcomes this year, I would like to discuss compensation alignment based on my deliverables.\"",
    "tip": "Frames the money discussion around merit, value delivery, and business alignment rather than personal financial needs.",
    "upgrade": "* Normal: I want a salary hike because I have worked hard this year. * Executive: \"I would like to discuss compensation alignment to reflect my expanded market value and leadership scope.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with calm, unshakable confidence: \"I would like to discuss compensation alignment based on my technical contributions this year.\"",
    "exercise": "",
    "takeaway": "Anchor salary negotiations directly to your delivered value and expanded scope."
  },
  {
    "id": "p208",
    "number": 208,
    "title": "I am looking for stretch opportunities to...",
    "hindi": "मैं अपनी क्षमताओं को और विकसित करने के लिए चुनौतीपूर्ण अवसरों (स्ट्रैच अपॉर्च्युनिटीज) की तलाश कर रहा/रही हूँ...",
    "whenToUse": "Use this in 1-on-1 calls when you feel comfortable in your current tasks and want to take on higher-level architectural or managerial responsibilities.",
    "example": "1-on-1 Sync: \"I am looking for stretch opportunities to lead system design for our next-generation platform.\"",
    "tip": "Signals high ambition and proactive initiative, signaling to your lead that you are ready for bigger responsibilities.",
    "upgrade": "* Normal: Give me some hard new tasks to do so I don't get bored. * Executive: \"I am looking for stretch opportunities to drive enterprise client technical discovery.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say enthusiastically: \"I am looking for stretch opportunities to represent our engineering team at cross-functional forums.\"",
    "exercise": "",
    "takeaway": "Ask for stretch assignments to accelerate your career trajectory."
  },
  {
    "id": "p209",
    "number": 209,
    "title": "To ensure alignment with team goals, I am prioritizing...",
    "hindi": "टीम के लक्ष्यों के साथ तालमेल सुनिश्चित करने के लिए, मैं इन कार्यों को प्राथमिकता दे रहा/रही हूँ...",
    "whenToUse": "Use this in regular status updates or review check-ins to demonstrate that your daily engineering focus maps directly to manager priorities.",
    "example": "Quarterly Sync: \"To ensure alignment with team goals, I am prioritizing API performance tuning over non-critical feature add-ons.\"",
    "tip": "Reassures leadership that you understand the bigger picture and aren't wasting time on pet projects that don't move the team's metrics.",
    "upgrade": "* Normal: I am focusing on what you told us is important for the team. * Executive: \"To ensure alignment with team goals, I am prioritizing platform reliability engineering.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say smoothly: \"To ensure alignment with team goals, I am prioritizing our cloud security audit items.\"",
    "exercise": "",
    "takeaway": "Regularly demonstrate how your daily priority list aligns with team-level goals."
  },
  {
    "id": "p2010",
    "number": 2010,
    "title": "I am committed to taking full ownership of...",
    "hindi": "मैं इस काम/प्रोजेक्ट की पूरी जवाबदेही और स्वामित्व (ओनरशिप) लेने के लिए प्रतिबद्ध हूँ...",
    "whenToUse": "Use this when stepping up to become the primary technical owner, module lead, or subject matter expert (SME) for a system.",
    "example": "Project Handover Call: \"I am committed to taking full ownership of our internal automation engine and driving its H2 roadmap.\"",
    "tip": "Ownership is the single most valued leadership trait in IT. Taking explicit ownership gives managers peace of mind.",
    "upgrade": "* Normal: I will be the main person responsible for this module now. * Executive: \"I am committed to taking full ownership of our platform modernization initiative.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with quiet authority and determination: \"I am committed to taking full ownership of our production deployment quality.\"",
    "exercise": "",
    "takeaway": "Declare explicit technical ownership to build authority and trust with leadership."
  },
  {
    "id": "p211",
    "number": 211,
    "title": "I have systematically reduced technical risk by...",
    "hindi": "मैंने इस माध्यम से तकनीकी जोखिम (टेक्निकल रिस्क) को योजनाबद्ध तरीके से कम किया है...",
    "whenToUse": "Use this in self-assessments to highlight how your work behind the scenes (e.g., adding automated backups, updating legacy dependencies, improving test coverage) protected the business from potential failures.",
    "example": "Self-Assessment Document: \"Over the last quarter, I have systematically reduced technical risk by deprecating unmaintained third-party libraries and setting up automated failovers.\"",
    "tip": "Preventing incidents isn't as loud as fixing active outages, but it’s far more valuable. Frame preventative engineering as active risk reduction during reviews.",
    "upgrade": "* Normal: I updated old packages so our app doesn't crash in the future. * Executive: \"I have systematically reduced technical risk across our deployment pipelines.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud 3 times: \"I have systematically reduced technical risk by implementing strict input validation rules.\"",
    "exercise": "",
    "takeaway": "Frame quiet maintenance and preventative coding as proactive business risk reduction."
  },
  {
    "id": "p212",
    "number": 212,
    "title": "To build capacity within the team, I...",
    "hindi": "टीम की कार्यक्षमता और क्षमता (कैपेसिटी) को बढ़ाने के लिए, मैंने...",
    "whenToUse": "Use this during appraisals to demonstrate how you helped scale team output by sharing knowledge, writing documentation, or creating reusable code libraries.",
    "example": "Performance Review: \"To build capacity within the team, I created modular code templates that reduced average feature development time by 20%.\"",
    "tip": "Senior roles are given to engineers who act as force multipliers. Showing how you increased other people's productivity proves you are ready for lead positions.",
    "upgrade": "* Normal: I wrote documentation and templates to help developers finish tasks faster. * Executive: \"To build capacity within the team, I standardized our microservice starter kits.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"To build capacity within the team, I spearheaded internal technical sharing sessions.\"",
    "exercise": "",
    "takeaway": "Highlight how your personal efforts scaled the overall delivery capacity of your peers."
  },
  {
    "id": "p213",
    "number": 213,
    "title": "I would like to benchmark my performance against...",
    "hindi": "मैं अपने प्रदर्शन की तुलना (बेंचमार्क) इस मानक से करना चाहता/चाहती हूँ...",
    "whenToUse": "Use this during 1-on-1 career syncs with your manager to establish clear, objective criteria for reaching the next promotion tier.",
    "example": "Career Roadmap Discussion: \"I would like to benchmark my performance against the Senior Architect competency matrix so we can map out my promotion path for next year.\"",
    "tip": "Asking for concrete benchmarks removes guesswork and emotional bias from performance evaluation, replacing it with clear targets.",
    "upgrade": "* Normal: Tell me what I need to do to get promoted to the next level. * Executive: \"I would like to benchmark my performance against the Staff Engineer expectations.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with analytical focus: \"I would like to benchmark my performance against our engineering leadership standards.\"",
    "exercise": "",
    "takeaway": "Use objective performance benchmarks to create explicit criteria for career advancement."
  },
  {
    "id": "p214",
    "number": 214,
    "title": "I am seeking alignment on my promotion timeline.",
    "hindi": "मैं अपनी पदोन्नति (प्रमोशन) की समय-सीमा पर आपकी सहमति और स्पष्टता चाहता/चाहती हूँ।",
    "whenToUse": "Use this in a formal mid-year or annual review when you have met your targets and want to lock in a clear timeline for your next title upgrade.",
    "example": "Performance Sync: \"Having met our agreed H1 deliverables and taken on squad lead responsibilities, I am seeking alignment on my promotion timeline.\"",
    "tip": "Direct, professional, and clear. It signals that you are intentional about your career progression without sounding demanding.",
    "upgrade": "* Normal: When will you give me my promotion and new job title? * Executive: \"I am seeking alignment on my promotion timeline based on my expanded scope.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say calmly and with firm conviction: \"I am seeking alignment on my promotion timeline for the upcoming appraisal cycle.\"",
    "exercise": "",
    "takeaway": "Proactively seek explicit alignment on your promotion roadmap and evaluation milestones."
  },
  {
    "id": "p215",
    "number": 215,
    "title": "I have driven process efficiency by...",
    "hindi": "मैंने इस माध्यम से प्रक्रियात्मक दक्षता (प्रोसेस एफिशिएंसी) को बढ़ाया है...",
    "whenToUse": "Use this in self-evaluations when showcasing how you eliminated useless meetings, streamlined code reviews, or automated release steps.",
    "example": "Appraisal Submission: \"I have driven process efficiency by replacing daily manual status checks with automated Jira integration dashboards.\"",
    "tip": "Managers love efficiency. Demonstrating that you saved operational time or effort highlights your business awareness.",
    "upgrade": "* Normal: I made our daily standup faster and removed useless manual reports. * Executive: \"I have driven process efficiency across our release verification pipeline.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say proudly: \"I have driven process efficiency by standardizing our deployment checklists.\"",
    "exercise": "",
    "takeaway": "Quantify process efficiency gains to demonstrate high-value organizational impact."
  },
  {
    "id": "p216",
    "number": 216,
    "title": "To expand my domain mastery, I plan to...",
    "hindi": "अपने डोमेन के ज्ञान (डोमेन मास्टरी) को और बढ़ाने के लिए, मेरी योजना यह है कि...",
    "whenToUse": "Use this when setting professional development goals focused on learning complex business domains (e.g., healthcare compliance, payment processing, algorithmic trading).",
    "example": "Development Plan Sync: \"To expand my domain mastery in fintech compliance, I plan to shadow our security team during the upcoming PCI-DSS audit.\"",
    "tip": "Shows that you value deep business knowledge alongside technical coding skills, making you indispensable to product teams.",
    "upgrade": "* Normal: I want to learn more about how our company's business logic works. * Executive: \"To expand my domain mastery, I plan to dive deeper into our enterprise analytics platform.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"To expand my domain mastery, I plan to study our core data infrastructure.\"",
    "exercise": "",
    "takeaway": "Invest in domain mastery to become a well-rounded technical and business expert."
  },
  {
    "id": "p217",
    "number": 217,
    "title": "I am actively cultivating cross-team relationships to...",
    "hindi": "मैं इस उद्देश्य के लिए अन्य टीमों के साथ सक्रिय रूप से संबंध (क्रॉस-टीम रिलेशनशिप्स) बना रहा/रही हूँ...",
    "whenToUse": "Use this in reviews to highlight how you collaborate with teams outside your immediate pod (e.g., DevOps, Security, Product, QA).",
    "example": "Self-Assessment: \"I am actively cultivating cross-team relationships with the security squad to streamline pre-release vulnerability scans.\"",
    "tip": "Cross-team networking breaks down operational silos and marks you as someone who can drive organization-wide initiatives.",
    "upgrade": "* Normal: I am making good connections with people in other technical teams. * Executive: \"I am actively cultivating cross-team relationships to accelerate system integration dependency sign-offs.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"I am actively cultivating cross-team relationships to improve joint delivery speed.\"",
    "exercise": "",
    "takeaway": "Demonstrate organizational leadership by actively building cross-functional networks."
  },
  {
    "id": "p218",
    "number": 218,
    "title": "I have consistently delivered under high-pressure scenarios by...",
    "hindi": "मैंने इस माध्यम से उच्च-दबाव वाली स्थितियों में भी लगातार बेहतरीन परिणाम दिए हैं...",
    "whenToUse": "Use this when reflecting on major production incidents, tight release windows, or critical client outages that you handled successfully.",
    "example": "Review Discussion: \"I have consistently delivered under high-pressure scenarios by maintaining clear incident logs and driving rapid root-cause resolution.\"",
    "tip": "Composure under pressure is a premium trait. Reminding leadership of your steady performance during crisis moments reinforces trust.",
    "upgrade": "* Normal: When severe production outages happened, I stayed calm and fixed them quickly. * Executive: \"I have consistently delivered under high-pressure scenarios during enterprise releases.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with quiet confidence: \"I have consistently delivered under high-pressure scenarios to meet client SLAs.\"",
    "exercise": "",
    "takeaway": "Highlight composure and execution reliability during high-pressure project phases."
  },
  {
    "id": "p219",
    "number": 219,
    "title": "I am requesting formal sponsorship for...",
    "hindi": "मैं इस कार्य/प्रोग्राम के लिए आधिकारिक प्रायोजन (स्पॉन्सरशिप) का अनुरोध कर रहा/रही हूँ...",
    "whenToUse": "Use this when asking your leadership for sponsorship regarding executive leadership courses, high-level certifications, or representing the company at tech conferences.",
    "example": "1-on-1 Development Sync: \"I am requesting formal sponsorship for the Advanced System Architecture Program to help lead our platform overhaul.\"",
    "tip": "\"Sponsorship\" implies a mutual investment: the company backs your growth, and you bring higher-level architectural value back to the firm.",
    "upgrade": "* Normal: Can the company sponsor my architectural training program fee? * Executive: \"I am requesting formal sponsorship for my enterprise cloud architecture certification.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with conviction: \"I am requesting formal sponsorship to attend the upcoming Cloud Developer Conference.\"",
    "exercise": "",
    "takeaway": "Frame training requests as formal sponsorships that yield mutual business value."
  },
  {
    "id": "p220",
    "number": 220,
    "title": "I want to align my personal growth with the department's roadmap.",
    "hindi": "मैं अपनी व्यक्तिगत प्रगति को विभाग के दीर्घकालिक रोडमैप और लक्ष्यों के साथ जोड़ना चाहता/चाहती हूँ।",
    "whenToUse": "Use this to close your annual appraisal or goal-setting meeting on a strong, aligned, and visionary note.",
    "example": "Appraisal Closing: \"Looking ahead to next year, I want to align my personal growth with the department's roadmap toward AI automation.\"",
    "tip": "The ultimate win-win statement. It proves you are invested in the company's long-term success while actively steering your own career forward.",
    "upgrade": "* Normal: I want to grow my career by doing work that helps our department goals. * Executive: \"I want to align my personal growth with the department's strategic technology roadmap.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with genuine commitment and warmth: \"I want to align my personal growth with the department's long-term cloud strategy.\"",
    "exercise": "",
    "takeaway": "Tie your personal career development directly to your department's long-term technology goals."
  },
  {
    "id": "p221",
    "number": 221,
    "title": "My primary focus today is on...",
    "hindi": "आज मेरा मुख्य ध्यान/फोकस इस कार्य पर है...",
    "whenToUse": "Use this in your daily standup to clearly communicate your core deliverable for the day without getting bogged down in minor operational noise.",
    "example": "Daily Standup Sync: \"Yesterday I completed the API schema validation. My primary focus today is on writing unit tests for the authentication workflow.\"",
    "tip": "Keep standup updates focused on high-level commitments. Stating a single \"primary focus\" keeps your update concise and actionable.",
    "upgrade": "* Normal: Today I will work on authentication testing and answer some emails. * Executive: \"My primary focus today is on completing unit testing for our core authentication module.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Read aloud 3 times: \"My primary focus today is on optimizing our database indexing queries.\"",
    "exercise": "",
    "takeaway": "State your single most important deliverable clearly during daily standups."
  },
  {
    "id": "p222",
    "number": 222,
    "title": "I am currently blocked by...",
    "hindi": "मैं वर्तमान में इस वजह से अटका हुआ/रुका हुआ हूँ...",
    "whenToUse": "Use this immediately in standup or Slack when a dependency, missing access, or pending code review prevents you from making progress.",
    "example": "Daily Standup Sync: \"I am currently blocked by missing API credentials for the staging environment; I've tagged the DevOps team for access.\"",
    "tip": "Flag blockages explicitly and early. Managers cannot help remove obstacles if they don't know where the pipeline is stalled.",
    "upgrade": "* Normal: I cannot do my task because DevOps didn't give me access yet. * Executive: \"I am currently blocked by pending access approvals for the staging deployment environment.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say clearly: \"I am currently blocked by unresolved schema changes in the upstream service.\"",
    "exercise": "",
    "takeaway": "Declare blockers immediately with clear specifics so Scrum Masters can clear the runway."
  },
  {
    "id": "p223",
    "number": 223,
    "title": "Let's take this offline to preserve standup time.",
    "hindi": "चलिए स्टैंडअप का समय बचाने के लिए इस चर्चा को बैठक के बाद (ऑफलाइन) करते हैं।",
    "whenToUse": "Use this when a 15-minute daily standup starts turning into a deep-dive technical debate between two or three developers.",
    "example": "Daily Standup Sync: \"This database migration detail is critical, but let's take this offline right after standup to preserve team time.\"",
    "tip": "Respecting the 15-minute standup boundary demonstrates respect for everyone's focus time and shows strong meeting hygiene.",
    "upgrade": "* Normal: Stop talking about this long technical issue now, let's talk later. * Executive: \"Let's take this technical deep-dive offline to preserve team standup cadence.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"Let's take this architectural discussion offline right after the sync.\"",
    "exercise": "",
    "takeaway": "Protect daily standup brevity by pushing deep-dive discussions to post-standup breakouts."
  },
  {
    "id": "p224",
    "number": 224,
    "title": "We need to re-estimate this user story.",
    "hindi": "हमें इस यूज़र स्टोरी का दोबारा मूल्यांकन (री-एस्टीमेट) करने की आवश्यकता है।",
    "whenToUse": "Use this during sprint refinement or standup when newly discovered technical complexity makes the original story point estimate inaccurate.",
    "example": "Sprint Refinement: \"Now that we know the legacy API lacks documentation, we need to re-estimate this user story from 3 points to 8 points.\"",
    "tip": "Don't suffer in silence with bad estimates. Raising re-estimation requests early prevents quiet burnout and late sprint misses.",
    "upgrade": "* Normal: This task is way harder than we thought, we need more points. * Executive: \"We need to re-estimate this user story due to discovered legacy technical debt.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with analytical focus: \"We need to re-estimate this user story to reflect the added security compliance checks.\"",
    "exercise": "",
    "takeaway": "Adjust story point estimates promptly when new technical complexity surfaces."
  },
  {
    "id": "p225",
    "number": 225,
    "title": "I have capacity to pull in another task.",
    "hindi": "मेरे पास एक और कार्य (टास्क) लेने/पूरा करने की क्षमता (कैपेसिटी) है।",
    "whenToUse": "Use this in standup when you finish your assigned sprint tasks ahead of schedule and are ready to pick up prioritized work from the backlog.",
    "example": "Mid-Sprint Standup: \"I finished the user onboarding module early, so I have capacity to pull in another task from the sprint backlog.\"",
    "tip": "Proactively pulling work demonstrates high ownership and keeps team sprint velocity high without waiting to be assigned work.",
    "upgrade": "* Normal: I finished my work early, give me something else to do. * Executive: \"I have capacity to pull in the next highest-priority backlog item.\"",
    "confidence": "🟢 Beginner",
    "speaking": "Say enthusiastically: \"I have capacity to pull in the bug fix ticket for the reporting module.\"",
    "exercise": "",
    "takeaway": "Show initiative by pulling prioritized backlog items as soon as your current tasks land."
  },
  {
    "id": "p226",
    "number": 226,
    "title": "Let's review our definition of done (DoD).",
    "hindi": "चलिए हमारी 'डेफिनेशन ऑफ डन' (कार्य पूरा होने की परिभाषा) की समीक्षा करते हैं।",
    "whenToUse": "Use this during sprint planning or retro when team members disagree on whether a task is complete (e.g., code written vs. code tested and documented).",
    "example": "Sprint Planning Call: \"Before marking this epic complete, let's review our definition of done to ensure security scanning is included.\"",
    "tip": "Aligning on the \"Definition of Done\" prevents last-minute surprises where code is \"done on my machine\" but not ready for production.",
    "upgrade": "* Normal: Is this task actually finished or do we still need to test it? * Executive: \"Let's review our definition of done to maintain consistent release quality.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say clearly: \"Let's review our definition of done before committing this ticket to the sprint.\"",
    "exercise": "",
    "takeaway": "Enforce a clear Definition of Done to guarantee shared quality standards across the squad."
  },
  {
    "id": "p227",
    "number": 227,
    "title": "This feature is scope creep and belongs in the backlog.",
    "hindi": "यह सुविधा स्कोप क्रीप (अतिरिक्त काम) है और इसे बैकलाग में होना चाहिए।",
    "whenToUse": "Use this during an active sprint when a product manager or client requests \"small extras\" that were not part of the committed sprint scope.",
    "example": "Sprint Execution Sync: \"Adding export to PDF wasn't part of our Sprint 8 commitment—this feature is scope creep and belongs in the backlog for Q4 prioritization.\"",
    "tip": "Protects sprint commitments. Accepting uncommitted work mid-sprint ruins velocity metrics and risks missing core deadlines.",
    "upgrade": "* Normal: Stop adding new ideas to this sprint, put them in Jira for later. * Executive: \"This requirement constitutes scope creep and should be triaged in the product backlog.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with steady authority: \"This feature request represents scope creep and belongs in the product backlog.\"",
    "exercise": "",
    "takeaway": "Defend sprint boundaries by routing uncommitted feature requests to the backlog."
  },
  {
    "id": "p228",
    "number": 228,
    "title": "Let's conduct a retrospective to capture these lessons learned.",
    "hindi": "चलिए इन सीखों को दर्ज करने के लिए एक पूर्वव्यापी बैठक (रेट्रोस्पेक्टिव) आयोजित करते हैं।",
    "whenToUse": "Use this after a major deployment, production outage, or sprint end to systematically analyze what went well and what needs improvement.",
    "example": "Post-Release Alignment: \"Now that the deployment is stable, let's conduct a retrospective to capture these lessons learned around environment configuration.\"",
    "tip": "Continuous improvement is the core of Agile. Retrospectives convert mistakes into team growth and better operational processes.",
    "upgrade": "* Normal: Let's have a quick retro meeting to discuss what went wrong. * Executive: \"Let's conduct a retrospective to capture these process lessons for our playbook.\"",
    "confidence": "🟡 Intermediate",
    "speaking": "Say warmly: \"Let's conduct a retrospective to refine our release checklists for next sprint.\"",
    "exercise": "",
    "takeaway": "Use retrospectives to institutionalize continuous operational learning across sprints."
  },
  {
    "id": "p229",
    "number": 229,
    "title": "We need to split this story to maintain sprint velocity.",
    "hindi": "हमें स्प्रिंट वेलोसिटी (गति) बनाए रखने के लिए इस बड़ी स्टोरी को छोटे हिस्सों में बांटना होगा।",
    "whenToUse": "Use this during sprint refinement when a single ticket is too large or complex to be completed reliably within a single two-week sprint cycle.",
    "example": "Refinement Call: \"A 13-point story is too large for one iteration—we need to split this story to maintain sprint velocity and lower delivery risk.\"",
    "tip": "Smaller user stories flow faster through the pipeline, reduce testing bottlenecks, and give a clearer view of actual sprint progress.",
    "upgrade": "* Normal: This ticket is too big, let's divide it into two smaller tickets. * Executive: \"We need to split this user story into smaller vertical slices to ensure predictable delivery.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with analytical focus: \"We need to split this story into frontend and backend deliverables.\"",
    "exercise": "",
    "takeaway": "Break down oversized user stories into manageable slices to keep sprint flow predictable."
  },
  {
    "id": "p230",
    "number": 230,
    "title": "Our sprint burn-down indicates we are on track for...",
    "hindi": "हमारा स्प्रिंट बर्न-डाउन चार्ट दर्शाता है कि हम सही दिशा में हैं...",
    "whenToUse": "Use this during mid-sprint check-ins or manager updates to give a data-backed progress update using standard Agile charts.",
    "example": "Mid-Sprint Review: \"Our sprint burn-down indicates we are on track for completing all 40 committed story points by Friday afternoon.\"",
    "tip": "Referencing Agile metrics like burn-down charts shows you manage tasks systematically using data, not just intuition or guesswork.",
    "upgrade": "* Normal: Looking at our chart, we will finish all sprint work on time. * Executive: \"Our sprint burn-down indicates we are fully on track to achieve our target release milestone.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with quiet confidence: \"Our sprint burn-down indicates we will complete our core deliverables ahead of schedule.\"",
    "exercise": "",
    "takeaway": "Anchor sprint progress reports to objective velocity and burn-down metrics."
  },
  {
    "id": "p231",
    "number": 231,
    "title": "To frame this from a strategic standpoint...",
    "hindi": "रणनीतिक दृष्टिकोण (स्ट्रैटेजिक स्टैंडपॉइंट) से इसे समझें तो...",
    "whenToUse": "Use this when shifting a conversation from lower-level code mechanics to broader business impact, ROI, or long-term organizational goals during pitches or executive briefings.",
    "example": "Executive Steering Committee: \"To frame this from a strategic standpoint, migrating to microservices reduces our market deployment time by 40% over the next two years.\"",
    "tip": "Immediately signals to C-level executives that you understand the bigger business picture beyond immediate technical tasks.",
    "upgrade": "* Normal: Let me tell you why this technical change is good for our business goals. * Executive: \"To frame this from a strategic standpoint, this architectural investment secures our enterprise scaling capabilities.\"",
    "confidence": "🔴 Executive",
    "speaking": "Read aloud 3 times: \"To frame this from a strategic standpoint, let's look at how this platform consolidation reduces operational overhead.\"",
    "exercise": "",
    "takeaway": "Elevate technical proposals by anchoring them directly to high-level strategic outcomes."
  },
  {
    "id": "p232",
    "number": 232,
    "title": "The core value proposition of this initiative is...",
    "hindi": "इस पहल (इनीशिएटिव) का मुख्य मूल्य प्रस्ताव (वैल्यू प्रपोजिशन) यह है...",
    "whenToUse": "Use this when pitching new automation projects, tooling upgrades, or system redesigns to non-technical budget owners.",
    "example": "Budget Approval Call: \"The core value proposition of this initiative is eliminating 15 hours of weekly manual reporting while guaranteeing zero data entry errors.\"",
    "tip": "Focusing on the value proposition makes funding and resource approvals effortless because business benefit is established upfront.",
    "upgrade": "* Normal: The main reason we should build this tool is to save manual effort and time. * Executive: \"The core value proposition of this initiative is accelerating client onboarding cycle times.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say smoothly: \"The core value proposition of this initiative is enhancing real-time telemetry visibility across our systems.\"",
    "exercise": "",
    "takeaway": "Pitch new technical initiatives by highlighting their fundamental value drivers."
  },
  {
    "id": "p233",
    "number": 233,
    "title": "Let's examine the macro-level impact on...",
    "hindi": "चलिए बड़े पैमाने पर होने वाले प्रभाव (मैक्रो-लेवल इम्पैक्ट) की जाँच करते हैं...",
    "whenToUse": "Use this when encouraging senior team leads or developers to consider how a localized code change affects overall system stability, cost, or compliance.",
    "example": "Architecture Review: \"While this database query tweak seems small, let's examine the macro-level impact on our peak cloud infrastructure billing.\"",
    "tip": "Demonstrates systemic thinking—a signature trait of Principal Architects and Engineering Directors.",
    "upgrade": "* Normal: Let's see how this small change affects the whole company system. * Executive: \"Let's examine the macro-level impact on our operational resilience.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with analytical focus: \"Let's examine the macro-level impact on customer retention metrics before altering this workflow.\"",
    "exercise": "",
    "takeaway": "Prompt teams to evaluate micro-level decisions against macro-level operational consequences."
  },
  {
    "id": "p234",
    "number": 234,
    "title": "We are positioning this solution as a key differentiator.",
    "hindi": "हम इस समाधान (सॉल्यूशन) को एक मुख्य प्रतिस्पर्धी बढ़त (की डिफरेंशिएटर) के रूप में स्थापित कर रहे हैं।",
    "whenToUse": "Use this when presenting a product feature or technical capability that sets your application apart from competitors in market reviews.",
    "example": "Product Roadmap Pitch: \"By integrating real-time predictive analytics into our dashboard, we are positioning this solution as a key differentiator in our market segment.\"",
    "tip": "Shows that you build software with competitive market positioning in mind, not just technical execution.",
    "upgrade": "* Normal: This new feature will make our app much better than our competitors' apps. * Executive: \"We are positioning this proprietary architecture as a key market differentiator.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with steady authority: \"We are positioning this solution as a key differentiator for our enterprise accounts.\"",
    "exercise": "",
    "takeaway": "Frame innovative technical features as strategic market differentiators."
  },
  {
    "id": "p235",
    "number": 235,
    "title": "I welcome your governance and oversight on...",
    "hindi": "मैं इस मामले में आपके मार्गदर्शन, शासन (गवर्नेंस) और निगरानी का स्वागत करता/करती हूँ...",
    "whenToUse": "Use this when inviting steering committees, compliance teams, or senior VPs to review high-risk deployment plans or major spend requests.",
    "example": "Steering Committee Kickoff: \"As we roll out our Generative AI pipeline, I welcome your governance and oversight on data privacy and compliance guardrails.\"",
    "tip": "Proactively seeking oversight projects confidence, transparency, and high executive maturity, dispelling fears of rogue engineering.",
    "upgrade": "* Normal: Please review our plan to make sure we aren't breaking any corporate rules. * Executive: \"I welcome your governance and oversight on our cloud migration security framework.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say respectfully and confidently: \"I welcome your governance and oversight on our cross-border data routing policies.\"",
    "exercise": "",
    "takeaway": "Build executive alignment by actively inviting compliance oversight on critical initiatives."
  },
  {
    "id": "p236",
    "number": 236,
    "title": "To optimize capital expenditure and operational spend...",
    "hindi": "पूंजीगत व्यय (CapEx) और परिचालन व्यय (OpEx) का संतुलन और अनुकूलन करने के लिए...",
    "whenToUse": "Use this when presenting infrastructure decisions (e.g., cloud vs. on-premise, build vs. buy) to Chief Financial Officers (CFOs) or Finance Leads.",
    "example": "Financial Review Call: \"To optimize capital expenditure and operational spend, we are migrating legacy server hardware to a serverless cloud model.\"",
    "tip": "Speaking fluently in financial terms like CapEx and OpEx instantly sets you apart from standard technical leads.",
    "upgrade": "* Normal: To spend less money on hardware and monthly bills, we are moving to cloud services. * Executive: \"To optimize capital expenditure and operational spend, we are rebalancing our cloud compute footprint.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say thoughtfully: \"To optimize capital expenditure and operational spend, let's explore SaaS licensing alternatives.\"",
    "exercise": "",
    "takeaway": "Align architectural pitches with enterprise financial optimization models."
  },
  {
    "id": "p237",
    "number": 237,
    "title": "We must drive organizational alignment around...",
    "hindi": "हमें इस विषय पर पूरे संगठन का तालमेल और सहमति (ऑर्गेनाइजेशनल अलाइनमेंट) कायम करनी होगी...",
    "whenToUse": "Use this when spearheading large-scale changes, such as adopting new security policies, switching cloud platforms, or shifting to AI tooling.",
    "example": "Leadership All-Hands: \"To make this platform migration successful, we must drive organizational alignment around our new API security standards.\"",
    "tip": "Acknowledges that technical change is only 20% code and 80% people/process management.",
    "upgrade": "* Normal: We need every team to agree and follow these new software development rules. * Executive: \"We must drive organizational alignment around our long-term cloud transformation roadmap.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with quiet authority: \"We must drive organizational alignment around our zero-trust security architecture.\"",
    "exercise": "",
    "takeaway": "Recognize that true technical transformation requires unified organizational buy-in."
  },
  {
    "id": "p238",
    "number": 238,
    "title": "Let's establish measurable Key Performance Indicators (KPIs).",
    "hindi": "चलिए मापने योग्य मुख्य प्रदर्शन संकेतक (KPIs) स्थापित करते हैं।",
    "whenToUse": "Use this at the start of any new project to ensure engineering progress is measured by objective metrics rather than subjective opinions.",
    "example": "Project Initiation Sync: \"Before writing code for the new portal, let's establish measurable Key Performance Indicators around page load speed and user retention.\"",
    "tip": "Setting concrete KPIs upfront guarantees you can clearly demonstrate project success during performance reviews and client demos.",
    "upgrade": "* Normal: Let's set some clear targets to check if our project succeeds. * Executive: \"Let's establish measurable Key Performance Indicators to track post-launch application adoption.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say clearly: \"Let's establish measurable Key Performance Indicators for system uptime and mean time to recovery.\"",
    "exercise": "",
    "takeaway": "Define explicit, quantitative KPIs to track technical success from day one."
  },
  {
    "id": "p239",
    "number": 239,
    "title": "This approach cultivates a culture of continuous innovation.",
    "hindi": "यह तरीका निरंतर नवाचार (कंटीन्यूअस इनोवेशन) की संस्कृति को बढ़ावा देता है।",
    "whenToUse": "Use this when pitching internal hackathons, technical debt sprints, or dedicated learning hours for engineering teams.",
    "example": "Engineering All-Hands: \"Allocating 10% of sprint capacity to exploratory AI R&D cultivates a culture of continuous innovation across our squads.\"",
    "tip": "Presents team-building and skill-upgrading programs as long-term investments in innovation culture rather than lost productivity.",
    "upgrade": "* Normal: Giving developers time to test new AI tools helps our team stay creative. * Executive: \"This framework cultivates a culture of continuous innovation and engineering excellence.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say proudly: \"This approach cultivates a culture of continuous innovation and technical ownership.\"",
    "exercise": "",
    "takeaway": "Champion practices that foster continuous innovation and long-term technical excellence."
  },
  {
    "id": "p240",
    "number": 240,
    "title": "In closing, our vision is to transform...",
    "hindi": "अंत में, हमारा दृष्टिकोण (विज़न) इसे पूरी तरह से बदलने/परिवर्तित करने का है...",
    "whenToUse": "Use this as a powerful closing line for major presentations, town halls, or executive pitches to leave a lasting, inspirational impact.",
    "example": "Town Hall Presentation Closing: \"In closing, our vision is to transform our legacy data pipeline into an intelligent, real-time analytics ecosystem.\"",
    "tip": "The ultimate concluding phrase. It summarizes your presentation into a bold, forward-looking vision statement.",
    "upgrade": "* Normal: At the end, we want to upgrade all our old applications to modern tools. * Executive: \"In closing, our vision is to transform our platform into a scalable, cloud-native enterprise solution.\"",
    "confidence": "🔴 Executive",
    "speaking": "Say with unshakable confidence and executive poise: \"In closing, our vision is to transform our engineering capabilities to drive seamless customer success.\"",
    "exercise": "",
    "takeaway": "Conclude executive presentations with a clear, inspiring vision statement."
  }
];

function confidenceInfo(text) {
  const t = (text || '').toLowerCase();
  if (t.includes('advanced') || t.includes('🔴')) {
    return { label: 'Advanced', color: '#C1554B' };
  }
  if (t.includes('beginner') || t.includes('🟢')) {
    return { label: 'Beginner', color: '#4FA98C' };
  }
  if (t.includes('intermediate') || t.includes('🟡')) {
    return { label: 'Intermediate', color: '#C9A24B' };
  }
  return { label: '', color: '#6B7185' };
}

function parseUpgrade(text) {
  if (!text) return null;

  const normalMatch = text.match(/(?:\*\s*)?Normal:\s*(.*?)(?=(?:\*\s*)?Executive:|$)/i);
  const executiveMatch = text.match(/(?:\*\s*)?Executive:\s*(.*)$/i);

  if (!normalMatch && !executiveMatch) return null;

  return {
    normal: normalMatch
      ? normalMatch[1].trim().replace(/^["']|["']$/g, '')
      : '',
    executive: executiveMatch
      ? executiveMatch[1].trim().replace(/^["']|["']$/g, '')
      : '',
  };
}

function parseExercise(text) {
  if (!text) return null;
  const answerMatch = text.match(/\(Answer:\s*([^)]+)\)/i);
  return {
    question: answerMatch ? text.slice(0, answerMatch.index).trim() : text,
    answer: answerMatch ? answerMatch[1].trim() : '',
  };
}

function Section({ icon, title, children, style = {} }) {
  if (!children) return null;

  return (
    <div style={{
      borderRadius: 10,
      padding: '0.85rem 1rem',
      background: '#F8FAFC',
      ...style,
    }}>
      <div style={{
        fontSize: '0.82rem',
        fontWeight: 800,
        color: '#475569',
        marginBottom: '0.35rem',
      }}>
        {icon} {title}
      </div>
      <div style={{ fontSize: '0.95rem', lineHeight: 1.55 }}>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  const [pointer, setPointer] = useState(0);
  const [shuffleOn, setShuffleOn] = useState(false);
  const [search, setSearch] = useState('');
  const [confFilter, setConfFilter] = useState('all');
  const [reviewed, setReviewed] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('reviewed-ids') || '[]'));
    } catch {
      return new Set();
    }
  });
  const [revealAnswer, setRevealAnswer] = useState(false);
  const [order, setOrder] = useState(() => PHRASES.map((_, i) => i));

  const filteredIndices = useMemo(() => {
    const q = search.trim().toLowerCase();

    return PHRASES
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => {
        if (confFilter !== 'all' && confidenceInfo(p.confidence).label !== confFilter) {
          return false;
        }

        if (q) {
          const haystack = [
            p.title,
            p.hindi,
            p.whenToUse,
            p.example,
            p.tip,
            p.upgrade,
            p.speaking,
            p.takeaway,
          ].join(' ').toLowerCase();

          if (!haystack.includes(q)) return false;
        }

        return true;
      })
      .map(({ i }) => i);
  }, [search, confFilter]);

  useEffect(() => {
    let next = [...filteredIndices];

    if (shuffleOn) {
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
    }

    setOrder(next);
    setPointer(0);
    setRevealAnswer(false);
  }, [filteredIndices, shuffleOn]);

  useEffect(() => {
    try {
      localStorage.setItem('reviewed-ids', JSON.stringify([...reviewed]));
    } catch {}
  }, [reviewed]);

  useEffect(() => {
    setRevealAnswer(false);
  }, [pointer]);

  const currentIndex = order[pointer];
  const currentPhrase = currentIndex === undefined ? null : PHRASES[currentIndex];
  const upgradeData = currentPhrase ? parseUpgrade(currentPhrase.upgrade) : null;
  const exerciseData = currentPhrase ? parseExercise(currentPhrase.exercise) : null;

  const goNext = () => {
    setPointer((p) => Math.min(p + 1, order.length - 1));
  };

  const goPrev = () => {
    setPointer((p) => Math.max(p - 1, 0));
  };

  const toggleReviewed = () => {
    if (!currentPhrase) return;

    setReviewed((prev) => {
      const next = new Set(prev);
      if (next.has(currentPhrase.id)) next.delete(currentPhrase.id);
      else next.add(currentPhrase.id);
      return next;
    });
  };

  useEffect(() => {
    const onKey = (event) => {
      const tag = event.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (event.key === 'ArrowRight') goNext();
      if (event.key === 'ArrowLeft') goPrev();
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [order.length]);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#F1F5F9',
      color: '#1E293B',
      fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      padding: '1.25rem',
      boxSizing: 'border-box',
    }}>
      <div style={{ maxWidth: 820, margin: '0 auto' }}>
        <header style={{
          background: 'white',
          border: '1px solid #E2E8F0',
          borderRadius: 14,
          padding: '1rem 1.15rem',
          marginBottom: '1rem',
          boxShadow: '0 4px 12px rgba(15, 23, 42, 0.05)',
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
          }}>
            <div>
              <h1 style={{
                margin: 0,
                fontSize: '1.35rem',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}>
                <BookOpen size={24} color="#2563EB" />
                IT Professional's Communication Bible
              </h1>
              <div style={{ marginTop: 5, color: '#64748B', fontSize: '0.85rem' }}>
                240 professional communication phrases • All content bundled in the app
              </div>
            </div>

            <div style={{
              padding: '0.45rem 0.7rem',
              borderRadius: 999,
              background: '#EFF6FF',
              color: '#1D4ED8',
              fontWeight: 800,
              fontSize: '0.8rem',
            }}>
              240 Phrases
            </div>
          </div>
        </header>

        <div style={{
          display: 'flex',
          gap: 8,
          marginBottom: '1rem',
          flexWrap: 'wrap',
        }}>
          <div style={{ position: 'relative', flex: '1 1 280px' }}>
            <Search
              size={17}
              style={{
                position: 'absolute',
                left: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#94A3B8',
              }}
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search phrases, Hindi, examples, tips..."
              style={{
                width: '100%',
                padding: '0.65rem 0.7rem 0.65rem 2.15rem',
                border: '1px solid #CBD5E1',
                borderRadius: 8,
                boxSizing: 'border-box',
                background: 'white',
                outline: 'none',
              }}
            />
          </div>

          <select
            value={confFilter}
            onChange={(e) => setConfFilter(e.target.value)}
            style={{
              padding: '0.65rem 0.75rem',
              border: '1px solid #CBD5E1',
              borderRadius: 8,
              background: 'white',
            }}
          >
            <option value="all">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <button
            onClick={() => setShuffleOn((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '0.65rem 0.8rem',
              border: '1px solid #CBD5E1',
              borderRadius: 8,
              background: shuffleOn ? '#DBEAFE' : 'white',
              color: shuffleOn ? '#1D4ED8' : '#475569',
              cursor: 'pointer',
              fontWeight: 700,
            }}
          >
            <Shuffle size={17} />
            {shuffleOn ? 'Shuffle On' : 'Shuffle'}
          </button>
        </div>

        {currentPhrase ? (
          <main style={{
            background: 'white',
            border: '1px solid #E2E8F0',
            borderRadius: 14,
            padding: '1.25rem',
            boxShadow: '0 6px 18px rgba(15, 23, 42, 0.06)',
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              marginBottom: '0.9rem',
            }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#64748B' }}>
                Card {pointer + 1} of {order.length}
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{
                  background: confidenceInfo(currentPhrase.confidence).color,
                  color: 'white',
                  padding: '0.3rem 0.55rem',
                  borderRadius: 6,
                  fontSize: '0.72rem',
                  fontWeight: 800,
                }}>
                  {confidenceInfo(currentPhrase.confidence).label || currentPhrase.confidence}
                </span>

                <button
                  onClick={toggleReviewed}
                  title="Mark reviewed"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 8,
                    border: '1px solid #E2E8F0',
                    background: reviewed.has(currentPhrase.id) ? '#DCFCE7' : 'white',
                    color: reviewed.has(currentPhrase.id) ? '#16A34A' : '#94A3B8',
                    cursor: 'pointer',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <Check size={18} />
                </button>
              </div>
            </div>

            <div style={{
              fontSize: '0.78rem',
              color: '#64748B',
              fontWeight: 800,
              marginBottom: 5,
            }}>
              PHRASE #{currentPhrase.number}
            </div>

            <h2 style={{
              margin: '0 0 0.75rem',
              fontSize: '1.5rem',
              lineHeight: 1.3,
              color: '#0F172A',
            }}>
              "{currentPhrase.title}"
            </h2>

            <Section icon="🇮🇳" title="Hindi Meaning">
              {currentPhrase.hindi}
            </Section>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
              <Section icon="🎯" title="When to Use">
                {currentPhrase.whenToUse}
              </Section>

              <Section icon="💼" title="Real Office Example" style={{ background: '#EFF6FF' }}>
                <span style={{ whiteSpace: 'pre-wrap', fontStyle: 'italic' }}>
                  {currentPhrase.example}
                </span>
              </Section>

              {upgradeData && (
                <Section icon="🚀" title="Executive Upgrade" style={{ background: '#F0FDF4', border: '1px solid #DCFCE7' }}>
                  {upgradeData.normal && (
                    <div style={{ marginBottom: 5 }}>
                      <span style={{ color: '#DC2626', fontWeight: 700 }}>❌ Normal:</span> 
                      {upgradeData.normal}
                    </div>
                  )}
                  {upgradeData.executive && (
                    <div>
                      <span style={{ color: '#16A34A', fontWeight: 700 }}>🚀 Executive:</span> 
                      "{upgradeData.executive}"
                    </div>
                  )}
                </Section>
              )}

              <Section icon="💡" title="Manager's Tip">
                {currentPhrase.tip}
              </Section>

              <Section icon="🗣️" title="Speaking Practice">
                {currentPhrase.speaking}
              </Section>

              {exerciseData && (
                <Section icon="📝" title="Mini Exercise" style={{ background: '#FFFBEB', border: '1px solid #FDE68A' }}>
                  <div>{exerciseData.question}</div>
                  {exerciseData.answer && (
                    <div style={{ marginTop: 8 }}>
                      <button
                        onClick={() => setRevealAnswer((v) => !v)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          padding: '0.35rem 0.6rem',
                          border: '1px solid #CBD5E1',
                          borderRadius: 6,
                          background: 'white',
                          cursor: 'pointer',
                          fontWeight: 700,
                          fontSize: '0.8rem',
                        }}
                      >
                        {revealAnswer ? <EyeOff size={15} /> : <Eye size={15} />}
                        {revealAnswer ? 'Hide Answer' : 'Reveal Answer'}
                      </button>
                      {revealAnswer && (
                        <span style={{
                          marginLeft: 10,
                          color: '#166534',
                          fontWeight: 800,
                        }}>
                          {exerciseData.answer}
                        </span>
                      )}
                    </div>
                  )}
                </Section>
              )}

              <Section icon="✅" title="Key Takeaway" style={{ background: '#F8FAFC' }}>
                {currentPhrase.takeaway}
              </Section>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 10,
              borderTop: '1px solid #E2E8F0',
              paddingTop: '1rem',
              marginTop: '1.25rem',
            }}>
              <button
                onClick={goPrev}
                disabled={pointer === 0}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '0.6rem 0.9rem',
                  border: '1px solid #CBD5E1',
                  borderRadius: 8,
                  background: 'white',
                  cursor: pointer === 0 ? 'not-allowed' : 'pointer',
                  opacity: pointer === 0 ? 0.5 : 1,
                  fontWeight: 700,
                }}
              >
                <ChevronLeft size={18} /> Prev
              </button>

              <button
                onClick={() => setPointer(0)}
                title="Restart current deck"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '0.6rem 0.9rem',
                  border: '1px solid #CBD5E1',
                  borderRadius: 8,
                  background: 'white',
                  cursor: 'pointer',
                }}
              >
                <RotateCcw size={17} />
              </button>

              <button
                onClick={goNext}
                disabled={pointer === order.length - 1}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '0.6rem 0.9rem',
                  border: 'none',
                  borderRadius: 8,
                  background: '#2563EB',
                  color: 'white',
                  cursor: pointer === order.length - 1 ? 'not-allowed' : 'pointer',
                  opacity: pointer === order.length - 1 ? 0.5 : 1,
                  fontWeight: 700,
                }}
              >
                Next <ChevronRight size={18} />
              </button>
            </div>
          </main>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '4rem 1rem',
            background: 'white',
            border: '1px dashed #CBD5E1',
            borderRadius: 14,
          }}>
            <RotateCcw size={34} color="#94A3B8" />
            <h3>No phrases found</h3>
            <p style={{ color: '#64748B' }}>
              Try another search or change the confidence filter.
            </p>
          </div>
        )}

        <footer style={{
          textAlign: 'center',
          color: '#94A3B8',
          fontSize: '0.78rem',
          padding: '1rem 0',
        }}>
          Content is embedded in App.jsx — no database, API, or import step is required.
          <br />
          Use ← and → arrow keys to navigate.
        </footer>
      </div>
    </div>
  );
}
