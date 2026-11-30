const pages = [
 {
  "index": 1,
  "label": "1/79",
  "title": "Large Language Models for Revenue Management: Introduction and Recent Advances",
  "chapter": "introduction",
  "alt": "WINE 2026 tutorial cover with the three authors and their NUS and Cornell affiliations.",
  "image": "slide-001.webp",
  "thumbnail": "thumbs/slide-001.webp"
 },
 {
  "index": 2,
  "label": "2/79",
  "title": "Outline",
  "chapter": "introduction",
  "alt": "Tutorial outline covering the introduction, three technical parts and the closing discussion.",
  "image": "slide-002.webp",
  "thumbnail": "thumbs/slide-002.webp"
 },
 {
  "index": 3,
  "label": "3/79",
  "title": "Outline",
  "chapter": "introduction",
  "alt": "Introduction outline covering revenue management, language models and automated optimization modeling.",
  "image": "slide-003.webp",
  "thumbnail": "thumbs/slide-003.webp"
 },
 {
  "index": 4,
  "label": "4/79",
  "title": "Optimization in Revenue Management",
  "chapter": "introduction",
  "alt": "Application areas of optimization in revenue management.",
  "image": "slide-004.webp",
  "thumbnail": "thumbs/slide-004.webp"
 },
 {
  "index": 5,
  "label": "5/79",
  "title": "The Optimization Workflow",
  "chapter": "introduction",
  "alt": "A retailer's orders and unit costs become a stock decision, a model, solver code and an operating decision.",
  "image": "slide-005.webp",
  "thumbnail": "thumbs/slide-005.webp"
 },
 {
  "index": 6,
  "label": "6/79",
  "title": "Running Example: The Newsvendor",
  "chapter": "introduction",
  "alt": "A retailer can stock up to 100 units and faces costs for shortages or leftovers on 60 confirmed orders.",
  "image": "slide-006.webp",
  "thumbnail": "thumbs/slide-006.webp"
 },
 {
  "index": 7,
  "label": "7/79",
  "title": "Large Language Model (LLM)",
  "chapter": "introduction",
  "alt": "An illustration predicts the next token repeatedly from the preceding tokens.",
  "image": "slide-007.webp",
  "thumbnail": "thumbs/slide-007.webp"
 },
 {
  "index": 8,
  "label": "8/79",
  "title": "Supervised Fine-Tuning (SFT)",
  "chapter": "introduction",
  "alt": "Paired requests and reference responses define a training loss that updates the model weights.",
  "image": "slide-008.webp",
  "thumbnail": "thumbs/slide-008.webp"
 },
 {
  "index": 9,
  "label": "9/79",
  "title": "LLM Agent",
  "chapter": "introduction",
  "alt": "An example agent uses successive language-model calls and tools to answer a library-hours question.",
  "image": "slide-009.webp",
  "thumbnail": "thumbs/slide-009.webp"
 },
 {
  "index": 10,
  "label": "10/79",
  "title": "Automated Optimization Modeling",
  "chapter": "introduction",
  "alt": "The retailer's requirements are translated into a mathematical formulation and solver code.",
  "image": "slide-010.webp",
  "thumbnail": "thumbs/slide-010.webp"
 },
 {
  "index": 11,
  "label": "11/79",
  "title": "Tutorial Map",
  "chapter": "introduction",
  "alt": "ORLM, LEAN-LLM-OPT, AutoREM, RobustOPT and OR-Bench are placed in the three tutorial parts.",
  "image": "slide-011.webp",
  "thumbnail": "thumbs/slide-011.webp"
 },
 {
  "index": 12,
  "label": "12/79",
  "title": "Outline",
  "chapter": "fine-tuning",
  "alt": "Part I introduces fine-tuning methods through ORLM.",
  "image": "slide-012.webp",
  "thumbnail": "thumbs/slide-012.webp"
 },
 {
  "index": 13,
  "label": "13/79",
  "title": "Fine-Tuning Methods for Optimization Modeling",
  "chapter": "fine-tuning",
  "alt": "Training data and a loss adapt a pretrained language model to generate formulations and solver code.",
  "image": "slide-013.webp",
  "thumbnail": "thumbs/slide-013.webp"
 },
 {
  "index": 14,
  "label": "14/79",
  "title": "ORLM: A Customizable Framework in Training Large Models for Automated Optimization Modeling",
  "chapter": "fine-tuning",
  "alt": "ORLM paper title, author list and Operations Research citation.",
  "image": "slide-014.webp",
  "thumbnail": "thumbs/slide-014.webp"
 },
 {
  "index": 15,
  "label": "15/79",
  "title": "Data Requirements",
  "chapter": "fine-tuning",
  "alt": "ORLM training cases need application coverage, adaptability and varied wording.",
  "image": "slide-015.webp",
  "thumbnail": "thumbs/slide-015.webp"
 },
 {
  "index": 16,
  "label": "16/79",
  "title": "An Expected Training Example",
  "chapter": "fine-tuning",
  "alt": "A worked training pair links a problem description to its formulation and solving program.",
  "image": "slide-016.webp",
  "thumbnail": "thumbs/slide-016.webp"
 },
 {
  "index": 17,
  "label": "17/79",
  "title": "OR-Instruct: A Framework for Generating Training Data",
  "chapter": "fine-tuning",
  "alt": "The OR-Instruct workflow expands, augments and filters optimization problems for a training set.",
  "image": "slide-017.webp",
  "thumbnail": "thumbs/slide-017.webp"
 },
 {
  "index": 18,
  "label": "18/79",
  "title": "Expansion for Comprehensive Coverage",
  "chapter": "fine-tuning",
  "alt": "A sampled application scenario and reference problems guide the generation of a new training example.",
  "image": "slide-018.webp",
  "thumbnail": "thumbs/slide-018.webp"
 },
 {
  "index": 19,
  "label": "19/79",
  "title": "Augmentation for Problem-Solution Diversity",
  "chapter": "fine-tuning",
  "alt": "Three augmentation operations vary the freight task, the wording or the formulation.",
  "image": "slide-019.webp",
  "thumbnail": "thumbs/slide-019.webp"
 },
 {
  "index": 20,
  "label": "20/79",
  "title": "Altering Objectives and Constraints",
  "chapter": "fine-tuning",
  "alt": "Requiring airplanes whenever trucks are selected changes the freight question, model and code.",
  "image": "slide-020.webp",
  "thumbnail": "thumbs/slide-020.webp"
 },
 {
  "index": 21,
  "label": "21/79",
  "title": "Rephrasing Questions",
  "chapter": "fine-tuning",
  "alt": "Alternate wordings preserve costs, capacities and the truck–ship exclusion in the freight problem.",
  "image": "slide-021.webp",
  "thumbnail": "thumbs/slide-021.webp"
 },
 {
  "index": 22,
  "label": "22/79",
  "title": "Incorporating Multiple Modeling Techniques",
  "chapter": "fine-tuning",
  "alt": "Two formulations encode the same truck–ship exclusion.",
  "image": "slide-022.webp",
  "thumbnail": "thumbs/slide-022.webp"
 },
 {
  "index": 23,
  "label": "23/79",
  "title": "Postprocessing and Filtering",
  "chapter": "fine-tuning",
  "alt": "The pipeline corrects minor API errors, removes failed programs and filters duplicates or benchmark overlap.",
  "image": "slide-023.webp",
  "thumbnail": "thumbs/slide-023.webp"
 },
 {
  "index": 24,
  "label": "24/79",
  "title": "Statistics of the Data Generated by OR-Instruct",
  "chapter": "fine-tuning",
  "alt": "Charts summarize industry coverage and optimization problem types in the OR-Instruct dataset.",
  "image": "slide-024.webp",
  "thumbnail": "thumbs/slide-024.webp"
 },
 {
  "index": 25,
  "label": "25/79",
  "title": "Performance on NL4Opt, Mamo, and IndustryOR",
  "chapter": "fine-tuning",
  "alt": "Accuracy comparisons on NL4Opt, Mamo and IndustryOR illustrate the performance of trained ORLM models.",
  "image": "slide-025.webp",
  "thumbnail": "thumbs/slide-025.webp"
 },
 {
  "index": 26,
  "label": "26/79",
  "title": "A Comparative Study on Problem-Solving Efficiency",
  "chapter": "fine-tuning",
  "alt": "A participant study compares solution time and modeling accuracy with and without ORLM assistance.",
  "image": "slide-026.webp",
  "thumbnail": "thumbs/slide-026.webp"
 },
 {
  "index": 27,
  "label": "27/79",
  "title": "LLMOPT [6]",
  "chapter": "fine-tuning",
  "alt": "LLMOPT combines a structured formulation, model alignment and test-time self-correction.",
  "image": "slide-027.webp",
  "thumbnail": "thumbs/slide-027.webp"
 },
 {
  "index": 28,
  "label": "28/79",
  "title": "SIRL [7]",
  "chapter": "fine-tuning",
  "alt": "Solver-informed reinforcement learning uses solver feedback and model files.",
  "image": "slide-028.webp",
  "thumbnail": "thumbs/slide-028.webp"
 },
 {
  "index": 29,
  "label": "29/79",
  "title": "OptiMind-RL [8]",
  "chapter": "fine-tuning",
  "alt": "OptiMind-RL uses class-specific formulation hints and multi-turn learning for model revision.",
  "image": "slide-029.webp",
  "thumbnail": "thumbs/slide-029.webp"
 },
 {
  "index": 30,
  "label": "30/79",
  "title": "Outline",
  "chapter": "agentic-methods",
  "alt": "Part II introduces LEAN-LLM-OPT, AutoREM and RobustOPT.",
  "image": "slide-030.webp",
  "thumbnail": "thumbs/slide-030.webp"
 },
 {
  "index": 31,
  "label": "31/79",
  "title": "Agentic Methods for Optimization Modeling",
  "chapter": "agentic-methods",
  "alt": "An agentic workflow decomposes a task, drafts model and code, runs a solver and revises its work.",
  "image": "slide-031.webp",
  "thumbnail": "thumbs/slide-031.webp"
 },
 {
  "index": 32,
  "label": "32/79",
  "title": "The Newsvendor with Uncertain Demand",
  "chapter": "agentic-methods",
  "alt": "Six historical demands replace the previously confirmed demand in the newsvendor decision.",
  "image": "slide-032.webp",
  "thumbnail": "thumbs/slide-032.webp"
 },
 {
  "index": 33,
  "label": "33/79",
  "title": "Large-Scale Optimization Model Auto-Formulation: Harnessing LLM Flexibility via Structured Workflow",
  "chapter": "agentic-methods",
  "alt": "LEAN-LLM-OPT paper title, authors and arXiv citation.",
  "image": "slide-033.webp",
  "thumbnail": "thumbs/slide-033.webp"
 },
 {
  "index": 34,
  "label": "34/79",
  "title": "96 Reference Examples, No Training",
  "chapter": "agentic-methods",
  "alt": "LEAN uses 96 reference instances as workflow demonstrations and a separate Large-Scale-OR test set.",
  "image": "slide-034.webp",
  "thumbnail": "thumbs/slide-034.webp"
 },
 {
  "index": 35,
  "label": "35/79",
  "title": "Large-Scale-OR: 101 Test Instances",
  "chapter": "agentic-methods",
  "alt": "Large-Scale-OR combines problem descriptions, separate data files and reference solutions across 101 instances.",
  "image": "slide-035.webp",
  "thumbnail": "thumbs/slide-035.webp"
 },
 {
  "index": 36,
  "label": "36/79",
  "title": "Our Method",
  "chapter": "agentic-methods",
  "alt": "LEAN-LLM-OPT agents follow demonstrations of the steps used to generate a formulation.",
  "image": "slide-036.webp",
  "thumbnail": "thumbs/slide-036.webp"
 },
 {
  "index": 37,
  "label": "37/79",
  "title": "Results on Large-Scale-OR",
  "chapter": "agentic-methods",
  "alt": "Large-Scale-OR model accuracy is compared with and without the LEAN workflow.",
  "image": "slide-037.webp",
  "thumbnail": "thumbs/slide-037.webp"
 },
 {
  "index": 38,
  "label": "38/79",
  "title": "Demo: LEAN-LLM-OPT in Action",
  "chapter": "agentic-methods",
  "alt": "Demonstration of the LEAN-LLM-OPT workflow.",
  "image": "slide-038.webp",
  "thumbnail": "thumbs/slide-038.webp",
  "demo": "lean"
 },
 {
  "index": 39,
  "label": "39/79",
  "title": "From Formulation to Reformulation",
  "chapter": "agentic-methods",
  "alt": "Modeling uncertain decisions introduces a reformulation step after the original model.",
  "image": "slide-039.webp",
  "thumbnail": "thumbs/slide-039.webp"
 },
 {
  "index": 40,
  "label": "40/79",
  "title": "Automated Reformulation of Robust Optimization via Memory-Augmented Large Language Models",
  "chapter": "agentic-methods",
  "alt": "AutoREM paper title, authors and NeurIPS citation.",
  "image": "slide-040.webp",
  "thumbnail": "thumbs/slide-040.webp"
 },
 {
  "index": 41,
  "label": "41/79",
  "title": "Introduction",
  "chapter": "agentic-methods",
  "alt": "The robust optimization pipeline identifies reformulation as the task examined by AutoREM.",
  "image": "slide-041.webp",
  "thumbnail": "thumbs/slide-041.webp"
 },
 {
  "index": 42,
  "label": "42/79",
  "title": "Motivation",
  "chapter": "agentic-methods",
  "alt": "Motivation for using experience memory in automated robust optimization reformulation.",
  "image": "slide-042.webp",
  "thumbnail": "thumbs/slide-042.webp"
 },
 {
  "index": 43,
  "label": "43/79",
  "title": "Related Work",
  "chapter": "agentic-methods",
  "alt": "Earlier optimization modeling and experience-memory methods provide context for AutoREM.",
  "image": "slide-043.webp",
  "thumbnail": "thumbs/slide-043.webp"
 },
 {
  "index": 44,
  "label": "44/79",
  "title": "Contribution",
  "chapter": "agentic-methods",
  "alt": "AutoRO-Bench evaluates reformulation and application tasks, and AutoREM revises a memory of experiences.",
  "image": "slide-044.webp",
  "thumbnail": "thumbs/slide-044.webp"
 },
 {
  "index": 45,
  "label": "45/79",
  "title": "RO Reformulation",
  "chapter": "agentic-methods",
  "alt": "An uncertain linear program is transformed into a deterministic robust counterpart.",
  "image": "slide-045.webp",
  "thumbnail": "thumbs/slide-045.webp"
 },
 {
  "index": 46,
  "label": "46/79",
  "title": "Newsvendor II: Interval Demand (RO)",
  "chapter": "agentic-methods",
  "alt": "Interval demand in the newsvendor problem leads to a finite linear program and an optimal stock of 63.5.",
  "image": "slide-046.webp",
  "thumbnail": "thumbs/slide-046.webp"
 },
 {
  "index": 47,
  "label": "47/79",
  "title": "AutoRO-Bench",
  "chapter": "agentic-methods",
  "alt": "AutoRO-Bench separates robust reformulation cases from end-to-end application tasks.",
  "image": "slide-047.webp",
  "thumbnail": "thumbs/slide-047.webp"
 },
 {
  "index": 48,
  "label": "48/79",
  "title": "AutoREM",
  "chapter": "agentic-methods",
  "alt": "The AutoREM architecture uses a reformulation experience memory with a pretrained language model.",
  "image": "slide-048.webp",
  "thumbnail": "thumbs/slide-048.webp"
 },
 {
  "index": 49,
  "label": "49/79",
  "title": "Offline Adaptation of REM",
  "chapter": "agentic-methods",
  "alt": "Unit-level experiences and edit operations support offline updates to the reformulation memory.",
  "image": "slide-049.webp",
  "thumbnail": "thumbs/slide-049.webp"
 },
 {
  "index": 50,
  "label": "50/79",
  "title": "Experiments",
  "chapter": "agentic-methods",
  "alt": "Experimental results compare in-distribution accuracy and out-of-distribution generalization.",
  "image": "slide-050.webp",
  "thumbnail": "thumbs/slide-050.webp"
 },
 {
  "index": 51,
  "label": "51/79",
  "title": "Experiments",
  "chapter": "agentic-methods",
  "alt": "An application and reformulation comparison evaluates AutoREM against LLM-based modeling methods.",
  "image": "slide-051.webp",
  "thumbnail": "thumbs/slide-051.webp"
 },
 {
  "index": 52,
  "label": "52/79",
  "title": "AutoREM: Takeaways",
  "chapter": "agentic-methods",
  "alt": "AutoREM takeaways cover the benchmark, experience memory and the value of offline adaptation.",
  "image": "slide-052.webp",
  "thumbnail": "thumbs/slide-052.webp"
 },
 {
  "index": 53,
  "label": "53/79",
  "title": "RobustOPT: A Human–AI Collaborative Modeling System for Robust and Distributionally Robust Optimization",
  "chapter": "agentic-methods",
  "alt": "RobustOPT paper title, authors, preprint and project website.",
  "image": "slide-053.webp",
  "thumbnail": "thumbs/slide-053.webp"
 },
 {
  "index": 54,
  "label": "54/79",
  "title": "RobustOPT: System Overview",
  "chapter": "agentic-methods",
  "alt": "RobustOPT follows a human-reviewed workflow from data and model identification through reformulation to solver results.",
  "image": "slide-054.webp",
  "thumbnail": "thumbs/slide-054.webp"
 },
 {
  "index": 55,
  "label": "55/79",
  "title": "From Automation to Collaboration",
  "chapter": "agentic-methods",
  "alt": "A buyer deciding how to protect against uncertain supplier prices illustrates the role of user interaction.",
  "image": "slide-055.webp",
  "thumbnail": "thumbs/slide-055.webp"
 },
 {
  "index": 56,
  "label": "56/79",
  "title": "A Walkthrough: Two-Asset Portfolio",
  "chapter": "agentic-methods",
  "alt": "A two-asset portfolio illustrates a joint ellipsoidal uncertainty set and its reformulation.",
  "image": "slide-056.webp",
  "thumbnail": "thumbs/slide-056.webp"
 },
 {
  "index": 57,
  "label": "57/79",
  "title": "Newsvendor III: Wasserstein DRO",
  "chapter": "agentic-methods",
  "alt": "A Wasserstein ambiguity set protects the newsvendor against distributions close to the six observed demands.",
  "image": "slide-057.webp",
  "thumbnail": "thumbs/slide-057.webp"
 },
 {
  "index": 58,
  "label": "58/79",
  "title": "Newsvendor IV: Mean and Range Only",
  "chapter": "agentic-methods",
  "alt": "A mean and a demand range define a moment-based ambiguity set for the newsvendor.",
  "image": "slide-058.webp",
  "thumbnail": "thumbs/slide-058.webp"
 },
 {
  "index": 59,
  "label": "59/79",
  "title": "One Newsvendor, Four Models",
  "chapter": "agentic-methods",
  "alt": "Four demand assumptions give different guaranteed costs and, in some cases, different stock decisions.",
  "image": "slide-059.webp",
  "thumbnail": "thumbs/slide-059.webp"
 },
 {
  "index": 60,
  "label": "60/79",
  "title": "Same Optimum, Wrong Model",
  "chapter": "agentic-methods",
  "alt": "Two supplier-price formulations can share an optimum yet disagree at other decisions.",
  "image": "slide-060.webp",
  "thumbnail": "thumbs/slide-060.webp"
 },
 {
  "index": 61,
  "label": "61/79",
  "title": "Exactness, Reuse, and Refutation",
  "chapter": "agentic-methods",
  "alt": "Pointwise values characterize exactness and allow a counterexample to refute a candidate reformulation.",
  "image": "slide-061.webp",
  "thumbnail": "thumbs/slide-061.webp"
 },
 {
  "index": 62,
  "label": "62/79",
  "title": "The Multi-Level Pointwise Check",
  "chapter": "agentic-methods",
  "alt": "Fixing a common decision in the original model and candidate program tests feasibility and worst-case cost.",
  "image": "slide-062.webp",
  "thumbnail": "thumbs/slide-062.webp"
 },
 {
  "index": 63,
  "label": "63/79",
  "title": "Results I: Interactive Workflow",
  "chapter": "agentic-methods",
  "alt": "Interactive workflow results cover complete inputs, clarifications and corrections across robust optimization tasks.",
  "image": "slide-063.webp",
  "thumbnail": "thumbs/slide-063.webp"
 },
 {
  "index": 64,
  "label": "64/79",
  "title": "Results II: Memory Module",
  "chapter": "agentic-methods",
  "alt": "Accuracy, cost and time are compared across memory and reasoning settings.",
  "image": "slide-064.webp",
  "thumbnail": "thumbs/slide-064.webp"
 },
 {
  "index": 65,
  "label": "65/79",
  "title": "Results III: Pointwise Check",
  "chapter": "agentic-methods",
  "alt": "A polyhedral robust model matches the reference optimum yet disagrees at many other tested decisions.",
  "image": "slide-065.webp",
  "thumbnail": "thumbs/slide-065.webp"
 },
 {
  "index": 66,
  "label": "66/79",
  "title": "RobustOPT Demo",
  "chapter": "agentic-methods",
  "alt": "Demonstration of the RobustOPT human–AI collaborative modeling system.",
  "image": "slide-066.webp",
  "thumbnail": "thumbs/slide-066.webp",
  "demo": "robustopt"
 },
 {
  "index": 67,
  "label": "67/79",
  "title": "RobustOPT: Takeaways and Next Steps",
  "chapter": "agentic-methods",
  "alt": "RobustOPT takeaways cover explicit reformulations, human modeling judgments, memory and pointwise checks.",
  "image": "slide-067.webp",
  "thumbnail": "thumbs/slide-067.webp"
 },
 {
  "index": 68,
  "label": "68/79",
  "title": "Outline",
  "chapter": "evaluation",
  "alt": "Part III covers modeling benchmarks, evaluation criteria and OR-Bench.",
  "image": "slide-068.webp",
  "thumbnail": "thumbs/slide-068.webp"
 },
 {
  "index": 69,
  "label": "69/79",
  "title": "Earlier Foundational Benchmarks",
  "chapter": "evaluation",
  "alt": "A table compares earlier optimization modeling benchmarks and the tasks each one represents.",
  "image": "slide-069.webp",
  "thumbnail": "thumbs/slide-069.webp"
 },
 {
  "index": 70,
  "label": "70/79",
  "title": "Recent Challenging Benchmarks",
  "chapter": "evaluation",
  "alt": "A table compares recent benchmarks for retail, mathematical programming, power systems, airlines and robust optimization.",
  "image": "slide-070.webp",
  "thumbnail": "thumbs/slide-070.webp"
 },
 {
  "index": 71,
  "label": "71/79",
  "title": "Evaluation Criteria",
  "chapter": "evaluation",
  "alt": "Code execution, optimal objective match and formulation equivalence test different aspects of a generated model.",
  "image": "slide-071.webp",
  "thumbnail": "thumbs/slide-071.webp"
 },
 {
  "index": 72,
  "label": "72/79",
  "title": "OR-Bench",
  "chapter": "evaluation",
  "alt": "OR-Bench is a community-sourced benchmark for automated optimization modeling.",
  "image": "slide-072.webp",
  "thumbnail": "thumbs/slide-072.webp"
 },
 {
  "index": 73,
  "label": "73/79",
  "title": "OR-Bench: Collection and Coverage [5]",
  "chapter": "evaluation",
  "alt": "OR-Bench collection counts, application domains and formulation types describe the contributed instances.",
  "image": "slide-073.webp",
  "thumbnail": "thumbs/slide-073.webp"
 },
 {
  "index": 74,
  "label": "74/79",
  "title": "OR-Bench: Instance Difficulty",
  "chapter": "evaluation",
  "alt": "Pass rates for three language models distinguish standard cases from difficult instances.",
  "image": "slide-074.webp",
  "thumbnail": "thumbs/slide-074.webp"
 },
 {
  "index": 75,
  "label": "75/79",
  "title": "OR-Bench: Quality Check Pipeline",
  "chapter": "evaluation",
  "alt": "A quality-check workflow audits descriptions and references for hard benchmark instances.",
  "image": "slide-075.webp",
  "thumbnail": "thumbs/slide-075.webp"
 },
 {
  "index": 76,
  "label": "76/79",
  "title": "Outline",
  "chapter": "discussion",
  "alt": "Outline of takeaways and future research directions.",
  "image": "slide-076.webp",
  "thumbnail": "thumbs/slide-076.webp"
 },
 {
  "index": 77,
  "label": "77/79",
  "title": "Takeaways",
  "chapter": "discussion",
  "alt": "Four takeaways revisit accessible modeling, fine-tuning, agent feedback and objective-based evaluation.",
  "image": "slide-077.webp",
  "thumbnail": "thumbs/slide-077.webp"
 },
 {
  "index": 78,
  "label": "78/79",
  "title": "Future Directions",
  "chapter": "discussion",
  "alt": "Research directions include realistic benchmarks, end-to-end projects and automated discovery and proof of OR theory.",
  "image": "slide-078.webp",
  "thumbnail": "thumbs/slide-078.webp"
 },
 {
  "index": 79,
  "label": "79/79",
  "title": "Thank You! Q & A",
  "chapter": "discussion",
  "alt": "Closing Q&A slide with links and QR codes for LEAN-LLM-OPT, AutoREM and RobustOPT.",
  "image": "slide-079.webp",
  "thumbnail": "thumbs/slide-079.webp"
 },
 {
  "index": 80,
  "label": "B1",
  "title": "Backup Slides",
  "chapter": "appendix",
  "alt": "Backup slides introduce further algorithm details, airline applications and additional experimental results.",
  "image": "slide-080.webp",
  "thumbnail": "thumbs/slide-080.webp"
 },
 {
  "index": 81,
  "label": "B2",
  "title": "Problem Classification Agent",
  "chapter": "appendix",
  "alt": "The first LEAN agent classifies an incoming request using a workflow demonstration.",
  "image": "slide-081.webp",
  "thumbnail": "thumbs/slide-081.webp"
 },
 {
  "index": 82,
  "label": "B3",
  "title": "Few-Shot Example Generation Agent",
  "chapter": "appendix",
  "alt": "A second LEAN agent retrieves related material and assembles a few-shot example of the modeling process.",
  "image": "slide-082.webp",
  "thumbnail": "thumbs/slide-082.webp"
 },
 {
  "index": 83,
  "label": "B4",
  "title": "Model Generation Agent",
  "chapter": "appendix",
  "alt": "The model-generation agent follows the workflow to produce an optimization model or Python solver code.",
  "image": "slide-083.webp",
  "thumbnail": "thumbs/slide-083.webp"
 },
 {
  "index": 84,
  "label": "B5",
  "title": "Results on Seven Public Benchmarks",
  "chapter": "appendix",
  "alt": "Seven public benchmarks compare optimization modeling systems.",
  "image": "slide-084.webp",
  "thumbnail": "thumbs/slide-084.webp"
 },
 {
  "index": 85,
  "label": "B6",
  "title": "Sales-Based Linear Programming (SBLP)",
  "chapter": "appendix",
  "alt": "A sales-based linear program describes fare products, demand segments and customer choice.",
  "image": "slide-085.webp",
  "thumbnail": "thumbs/slide-085.webp"
 },
 {
  "index": 86,
  "label": "B7",
  "title": "Fare-Class Allocation Results",
  "chapter": "appendix",
  "alt": "An airline capacity allocation comparison considers retrieval and few-shot workflow guidance.",
  "image": "slide-086.webp",
  "thumbnail": "thumbs/slide-086.webp"
 },
 {
  "index": 87,
  "label": "B8",
  "title": "Experiments",
  "chapter": "appendix",
  "alt": "Memory statistics compare the learned reformulation memories.",
  "image": "slide-087.webp",
  "thumbnail": "thumbs/slide-087.webp"
 },
 {
  "index": 88,
  "label": "B9",
  "title": "Experiments",
  "chapter": "appendix",
  "alt": "Examples compare learned entries from ACE, ReasoningBank and AutoREM with an expert-written rule.",
  "image": "slide-088.webp",
  "thumbnail": "thumbs/slide-088.webp"
 },
 {
  "index": 89,
  "label": "B10",
  "title": "Experiments",
  "chapter": "appendix",
  "alt": "Memory learned on one base model is evaluated with other language models.",
  "image": "slide-089.webp",
  "thumbnail": "thumbs/slide-089.webp"
 },
 {
  "index": 90,
  "label": "B11",
  "title": "Experiments: Generalization and Ablation",
  "chapter": "appendix",
  "alt": "Additional AutoREM experiments examine generalization and the contribution of individual components.",
  "image": "slide-090.webp",
  "thumbnail": "thumbs/slide-090.webp"
 },
 {
  "index": 91,
  "label": "B12",
  "title": "What to Protect Against?",
  "chapter": "appendix",
  "alt": "A two-asset portfolio illustrates how the user chooses between descriptions of uncertain returns.",
  "image": "slide-091.webp",
  "thumbnail": "thumbs/slide-091.webp"
 },
 {
  "index": 92,
  "label": "B13",
  "title": "Customizable Memory: Math vs. Code",
  "chapter": "appendix",
  "alt": "Separate mathematical and coding memories support reformulation and solver implementation.",
  "image": "slide-092.webp",
  "thumbnail": "thumbs/slide-092.webp"
 }
];
