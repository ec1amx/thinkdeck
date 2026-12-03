// Thinkdeck card library. Edit freely: each card needs id, topic, title, body.
// topic is "econ" or "philosophy". Separate paragraphs in body with a blank line (\n\n).
const CARDS = [
  // ---------------- Economics ----------------
  {
    id: "e01", topic: "econ", title: "Comparative advantage",
    body: "A country, or a person, can gain from trade even when it is worse at producing everything. What matters is relative cost: how much of one thing you give up to make one more unit of another. In Ricardo’s example Portugal makes both wine and cloth more cheaply than England, but its edge is bigger in wine. If Portugal specialises in wine and England in cloth, and they trade, both end up with more of both goods.\n\nThe point is about opportunity cost, not skill. A surgeon who types faster than their assistant should still hire the assistant.",
    takeaway: "Specialise where your opportunity cost is lowest, not where you are best.",
    source: "David Ricardo, Principles of Political Economy and Taxation (1817)"
  },
  {
    id: "e02", topic: "econ", title: "The market for lemons",
    body: "When sellers know more about quality than buyers, buyers will only pay for average quality. Owners of good used cars then find the price too low and leave the market. Average quality falls, so the price falls further, and the market can unravel until only lemons remain.\n\nThe same logic appears in health insurance (the sickest are keenest to buy), in credit markets and in hiring. Warranties, brands, certification and compulsory insurance pools are all, in part, ways of dealing with hidden information.",
    takeaway: "Hidden information can shut down markets that would benefit everyone.",
    source: "George Akerlof, “The Market for ‘Lemons’” (1970)"
  },
  {
    id: "e03", topic: "econ", title: "The commons need not be tragic",
    body: "If a pasture is open to all, each herder gets the full benefit of adding a cow but bears only part of the cost of overgrazing. Choices that make sense for each person ruin the pasture for all. Hardin concluded that shared resources need either private ownership or state control.\n\nElinor Ostrom studied real fisheries, forests and irrigation systems and found a third option. Communities often manage shared resources well with local rules, monitoring by the users themselves, and sanctions that escalate with repeat offences.",
    takeaway: "Shared resources can be managed well when users make and enforce the rules.",
    source: "Garrett Hardin (1968); Elinor Ostrom, Governing the Commons (1990)"
  },
  {
    id: "e04", topic: "econ", title: "The Lucas critique",
    body: "Suppose past data show that higher inflation went with lower unemployment. Can policymakers exploit that trade-off? Lucas argued they cannot rely on it. The estimated relationship reflects how people behaved under the old policy. Change the policy and people change their expectations and behaviour, and the relationship shifts.\n\nThe critique pushed macroeconomics toward models built on preferences and technology, the “deep parameters” that should stay put when policy changes.",
    takeaway: "A relationship estimated under one policy may break when the policy changes.",
    source: "Robert Lucas, “Econometric Policy Evaluation: A Critique” (1976)"
  },
  {
    id: "e05", topic: "econ", title: "Goodhart’s law",
    body: "Charles Goodhart noticed that monetary measures the Bank of England tried to control stopped behaving as they had once policy leaned on them. More generally, once people are rewarded for hitting a number, they find ways to hit the number that do not deliver what it was meant to track.\n\nHospitals cut recorded waiting times by delaying when the clock starts. Schools teach to the test. Researchers form citation circles. In each case the indicator improves while the underlying thing does not.",
    takeaway: "A number used as a target stops measuring what it used to.",
    source: "Charles Goodhart (1975); popular phrasing by Marilyn Strathern (1997)"
  },
  {
    id: "e06", topic: "econ", title: "Permanent income",
    body: "Friedman argued that people base spending not on this year’s income but on what they expect to earn on average over the long run. A one-off bonus is mostly saved; a permanent pay rise is mostly spent.\n\nThis explains why consumption is smoother than income and why temporary tax rebates often do less than hoped. Later evidence found that many households do spend windfalls, often because they cannot borrow, and that gap is now a central topic in household finance.",
    takeaway: "Spending follows expected lifetime resources, unless people cannot borrow.",
    source: "Milton Friedman, A Theory of the Consumption Function (1957)"
  },
  {
    id: "e07", topic: "econ", title: "Moral hazard",
    body: "Once insured against a risk, people have less reason to avoid it. A fully insured driver may take less care; a bank that expects a bailout may take bigger bets. The underlying problem is hidden action: the insurer cannot see how much care is taken.\n\nDeductibles, co-payments and pay tied to results all try to keep some of the consequences with the person who controls the risk. The trade-off cannot be escaped: more insurance means weaker incentives.",
    takeaway: "Protection from consequences changes behaviour.",
    source: "Kenneth Arrow (1963); Bengt Holmström, “Moral Hazard and Observability” (1979)"
  },
  {
    id: "e08", topic: "econ", title: "The Coase theorem",
    body: "A factory’s smoke damages a neighbouring laundry. Who should pay? Coase showed that if property rights are clear and bargaining costs nothing, the two will negotiate to the efficient outcome whichever side holds the right. The law only changes who pays whom.\n\nThe real lesson runs the other way. Because bargaining is rarely free, transaction costs decide outcomes, and so the law and the design of institutions matter a great deal. The paper founded the field of law and economics.",
    takeaway: "If bargaining were free the law would not affect efficiency. It never is free.",
    source: "Ronald Coase, “The Problem of Social Cost” (1960)"
  },
  {
    id: "e09", topic: "econ", title: "The prisoner’s dilemma",
    body: "Two suspects are questioned separately. Each does better by confessing whatever the other does, yet both would be better off if both stayed silent. Choices that are rational for each produce a worse result for both.\n\nThe same structure shows up in arms races, price wars and climate agreements. When the game is repeated with no known end, cooperation can be sustained by the threat of future punishment, which is why reputations and long relationships matter.",
    takeaway: "Rational individuals can end up worse off than if they had cooperated.",
    source: "Flood and Dresher (1950), named by Albert Tucker; Robert Axelrod, The Evolution of Cooperation (1984)"
  },
  {
    id: "e10", topic: "econ", title: "Present bias",
    body: "Offered £100 today or £110 next week, many people take the £100. Offered £100 in a year or £110 in a year and a week, most wait. The preference flips as the choice gets close.\n\nThis makes plans inconsistent over time: tomorrow’s self puts off the saving or exercise that today’s self intended. Commitment devices such as automatic enrolment in pensions or savings accounts that are hard to withdraw from help people stick to their plans.",
    takeaway: "We plan patiently and act impatiently; commitment devices close the gap.",
    source: "David Laibson, “Golden Eggs and Hyperbolic Discounting” (1997); O’Donoghue and Rabin (1999)"
  },
  {
    id: "e11", topic: "econ", title: "Signalling",
    body: "Spence asked why employers pay more for degrees even if education taught nothing useful. If studying costs less effort for more able people, only they will find the degree worth getting, so holding one reveals ability.\n\nA signal works only if it is costly to fake. The idea explains behaviour that looks wasteful at first sight: costly office buildings, generous warranties, and dividends paid by firms that could have kept the cash.",
    takeaway: "A signal is believable when it is cheaper for the type it is meant to reveal.",
    source: "Michael Spence, “Job Market Signaling” (1973)"
  },
  {
    id: "e12", topic: "econ", title: "Efficient markets",
    body: "If prices already reflect the available information, nobody can consistently earn extra returns by trading on that information. Fama distinguished a weak form (past prices), a semi-strong form (all public information) and a strong form (all information, including private).\n\nMost actively managed funds trail low-cost index funds after fees, which fits the hypothesis. Bubbles, momentum and the limits to arbitrage remain the main arguments against it.",
    takeaway: "Beating the market is hard because the market has already done the obvious analysis.",
    source: "Eugene Fama, “Efficient Capital Markets” (1970)"
  },
  {
    id: "e13", topic: "econ", title: "The St Petersburg paradox",
    body: "A coin is tossed until it lands heads, and the payout doubles with every toss it takes. The expected payout is infinite, yet almost nobody would pay more than a few coins to play.\n\nDaniel Bernoulli’s answer was that people value the utility of money, not money itself, and each extra coin adds less utility than the one before. With logarithmic utility the game is worth only a small sum. This diminishing marginal utility is the root of risk aversion.",
    takeaway: "Diminishing marginal utility makes people avoid risk.",
    source: "Daniel Bernoulli, “Exposition of a New Theory on the Measurement of Risk” (1738)"
  },
  {
    id: "e14", topic: "econ", title: "Loss aversion",
    body: "Prospect theory says people judge outcomes as gains or losses relative to a reference point, and losses hurt roughly twice as much as equal gains please. Most people turn down a 50-50 bet to win £110 or lose £100.\n\nLoss aversion helps explain the endowment effect (owners ask more to sell a mug than buyers will pay for it) and why framing a policy as avoiding a loss persuades more than framing it as a gain.",
    takeaway: "A loss weighs more than a gain of the same size.",
    source: "Daniel Kahneman and Amos Tversky, “Prospect Theory” (1979)"
  },
  {
    id: "e15", topic: "econ", title: "Arrow’s impossibility theorem",
    body: "Can individual rankings be combined into a sensible social ranking? Arrow listed mild-looking conditions: if everyone prefers A to B, so does society; the social ranking of two options depends only on how people rank those two; and no single person dictates. With three or more options, no rule meets all of them.\n\nCondorcet had shown that majority voting can cycle: A beats B, B beats C, C beats A. Arrow showed this is a general limit, not a quirk of majority rule.",
    takeaway: "Every voting rule gives up something that seemed essential.",
    source: "Kenneth Arrow, Social Choice and Individual Values (1951)"
  },
  {
    id: "e16", topic: "econ", title: "Opportunity cost and sunk cost",
    body: "The cost of anything is what you give up to get it. A free concert ticket still costs the evening you could have spent another way; a PhD costs the salary you did not earn.\n\nSunk costs are gone whatever you do next, so they should not affect the choice. Sitting through a bad film because you paid for the ticket adds a wasted evening to the price of the ticket.",
    takeaway: "Count what you give up next; ignore what you have already spent.",
    source: "Term from David L. Green (1894); developed by Friedrich von Wieser"
  },
  {
    id: "e17", topic: "econ", title: "Ricardian equivalence",
    body: "If the government cuts taxes today and borrows the difference, it must raise taxes later to repay. Households that look ahead and care about their heirs would save the whole tax cut to meet those future taxes, leaving spending unchanged. Borrowing and taxing would then have the same effect.\n\nThe result needs strong assumptions: no borrowing limits, long horizons, lump-sum taxes. Ricardo himself doubted people behaved this way. Its value is as a benchmark for asking why fiscal policy works when it does.",
    takeaway: "Deficits affect spending only because people are not perfectly forward-looking.",
    source: "Robert Barro, “Are Government Bonds Net Wealth?” (1974)"
  },
  {
    id: "e18", topic: "econ", title: "Bank runs",
    body: "Banks fund long-term loans that are hard to sell with deposits that can be withdrawn at any moment. That provides useful liquidity but creates two possible outcomes. If everyone expects others to stay, staying is best. If everyone expects a run, running is best, and even a sound bank can fail.\n\nDeposit insurance and a lender of last resort remove the bad outcome by removing the reason to run. Silicon Valley Bank in 2023 showed how fast a run can move when deposits are uninsured and withdrawals take a tap on a phone.",
    takeaway: "Fear of a run can cause the run.",
    source: "Douglas Diamond and Philip Dybvig (1983); Nobel Prize 2022"
  },
  {
    id: "e19", topic: "econ", title: "Precautionary saving",
    body: "When future income is uncertain, people save more than they would if the same average income were certain. This requires marginal utility to be convex, a property Kimball called prudence.\n\nPrecautionary motives help explain why households with volatile earnings, or with poor health insurance, hold more wealth, and why spending can drop when uncertainty rises even before anyone loses income.",
    takeaway: "Uncertainty by itself makes people save.",
    source: "Hayne Leland (1968); Miles Kimball, “Precautionary Saving in the Small and in the Large” (1990)"
  },
  {
    id: "e20", topic: "econ", title: "The equity premium puzzle",
    body: "US stocks have historically returned around six percentage points a year more than safe bonds. Mehra and Prescott showed that standard models can fit this gap only if investors are implausibly risk averse, because stock returns do not move closely enough with consumption.\n\nProposed explanations include rare disasters, habit formation, loss aversion, limited participation in the stock market, and the chance that US history was a lucky draw. None has settled the question.",
    takeaway: "Stocks have paid far more than standard theory says they should.",
    source: "Rajnish Mehra and Edward Prescott, “The Equity Premium: A Puzzle” (1985)"
  },
  {
    id: "e21", topic: "econ", title: "Baumol’s cost disease",
    body: "A string quartet needs the same four players and the same time as it did in 1800. Wages across the economy rise with productivity elsewhere, and to keep its musicians the quartet has to pay those wages, so the relative cost of live music rises.\n\nThe same applies to teaching, nursing and care work. It helps explain why education and health take a growing share of spending in rich countries without anyone becoming less efficient.",
    takeaway: "Services whose productivity stands still get relatively dearer as everything else improves.",
    source: "William Baumol and William Bowen, Performing Arts: The Economic Dilemma (1966)"
  },

  // ---------------- Philosophy ----------------
  {
    id: "p01", topic: "philosophy", title: "I think, therefore I am",
    body: "Descartes set out to doubt everything that could be doubted: his senses, the outside world, even mathematics, since an evil demon might be deceiving him. One thing survived. Doubting is a kind of thinking, and thinking needs a thinker.\n\nCritics asked whether he had earned the “I”; Lichtenberg suggested he was entitled only to “there is thinking”. Even so, the method of systematic doubt shaped modern theories of knowledge.",
    takeaway: "Even total doubt shows that something is doing the doubting.",
    source: "René Descartes, Discourse on Method (1637); Meditations (1641)"
  },
  {
    id: "p02", topic: "philosophy", title: "The is–ought gap",
    body: "Hume noticed that moral arguments often move from statements about what is the case to claims about what ought to be done, without explaining the step. Facts alone, he argued, cannot entail an obligation; some value premise is always slipped in.\n\n“Smoking harms your health, so you ought not to smoke” works only with the extra premise that you ought to avoid harming your health. The gap is a check on arguments that treat what is natural or usual as therefore right.",
    takeaway: "You cannot get an ought from an is without adding a value premise.",
    source: "David Hume, A Treatise of Human Nature (1739–40), Book III"
  },
  {
    id: "p03", topic: "philosophy", title: "The categorical imperative",
    body: "Kant held that moral duties bind us whatever we happen to want. One test: act only on a rule you could will everyone to follow. A false promise fails it, because if everyone made false promises, nobody would accept a promise and the practice would collapse.\n\nAnother version: treat people, yourself included, always as ends and never merely as means. Relying on others is fine; using them in ways they could not agree to is not.",
    takeaway: "Ask whether your rule would still work if everyone followed it.",
    source: "Immanuel Kant, Groundwork of the Metaphysics of Morals (1785)"
  },
  {
    id: "p04", topic: "philosophy", title: "Utilitarianism",
    body: "The right act is the one that produces the most well-being, counting everyone’s equally. Bentham measured well-being as pleasure and the absence of pain; Mill added that some pleasures are of higher quality than others.\n\nUtilitarian reasoning underlies cost-benefit analysis and welfare economics. Critics point to cases where maximising the total seems to allow terrible treatment of a few, and to the difficulty of comparing well-being across people.",
    takeaway: "Judge actions by their consequences, counting everyone equally.",
    source: "Jeremy Bentham, Principles of Morals and Legislation (1789); J. S. Mill, Utilitarianism (1861)"
  },
  {
    id: "p05", topic: "philosophy", title: "The trolley problem",
    body: "A runaway trolley will kill five people unless you pull a lever that sends it onto a track where it will kill one. Most people say pull. Now suppose the only way to stop it is to push a large man off a footbridge into its path. The numbers are the same, yet most people say no.\n\nWhat explains the difference? Candidates include the doctrine of double effect (harm as a side effect versus harm as a means) and the difference between doing and allowing. The puzzle now turns up in debates about self-driving cars.",
    takeaway: "Our moral intuitions track more than the number of lives.",
    source: "Philippa Foot (1967); Judith Jarvis Thomson (1976, 1985)"
  },
  {
    id: "p06", topic: "philosophy", title: "The veil of ignorance",
    body: "Rawls asked which principles of justice you would choose if you did not know your place in society: your class, talents, sex or idea of the good life. Behind this veil you could not tilt the rules toward yourself.\n\nHe argued you would choose equal basic liberties and allow inequalities only if they benefit the worst off. Economists noticed this resembles a maximin rule, and Harsanyi argued that the same thought experiment leads to utilitarianism instead.",
    takeaway: "Fair rules are the ones you would pick without knowing who you will be.",
    source: "John Rawls, A Theory of Justice (1971); John Harsanyi (1953, 1975)"
  },
  {
    id: "p07", topic: "philosophy", title: "The ship of Theseus",
    body: "Theseus’s ship is kept in Athens and its planks are replaced one by one as they rot. Once every plank is new, is it the same ship? Hobbes added a twist: suppose someone kept the old planks and rebuilt the original. Which one is Theseus’s ship?\n\nThe puzzle asks what makes a thing persist through change. Bodies replace most of their cells; firms replace all their staff. Identity may depend on continuity of form and function rather than of material.",
    takeaway: "What makes something the same thing over time is harder to pin down than it looks.",
    source: "Plutarch, Life of Theseus; Thomas Hobbes, De Corpore (1655)"
  },
  {
    id: "p08", topic: "philosophy", title: "The Gettier problem",
    body: "For centuries knowledge was taken to be justified true belief. Gettier gave counterexamples. Smith has good reason to think Jones will get the job and that Jones has ten coins in his pocket, so he concludes that the person who gets the job has ten coins in their pocket. In fact Smith gets the job, and happens to have ten coins himself. His belief is justified and true, but it is not knowledge.\n\nThe three-page paper set off decades of attempts to find the missing ingredient.",
    takeaway: "A justified true belief can be right by luck, and luck is not knowledge.",
    source: "Edmund Gettier, “Is Justified True Belief Knowledge?” (1963)"
  },
  {
    id: "p09", topic: "philosophy", title: "The problem of induction",
    body: "We expect the sun to rise tomorrow because it always has. But what justifies inferring the future from the past? Not logic: it is no contradiction for the sun to fail to rise. Not experience either, because arguing that induction has worked before is itself an induction.\n\nHume concluded that our reliance on induction is a habit of mind, not a conclusion of reason. Russell’s chicken, fed every day until the day the farmer wrings its neck, is the cautionary tale.",
    takeaway: "Past regularities do not logically guarantee future ones.",
    source: "David Hume, Enquiry Concerning Human Understanding (1748); Bertrand Russell, The Problems of Philosophy (1912)"
  },
  {
    id: "p10", topic: "philosophy", title: "The experience machine",
    body: "Suppose a machine could give you any experiences you wanted, such as writing a great novel or falling in love, while you floated in a tank convinced it was all real. Would you plug in for life?\n\nNozick bet that most people would not, which suggests we care about more than how life feels from the inside: we want to actually do things and be in touch with reality. That challenges hedonism, and measures of welfare built only on reported happiness.",
    takeaway: "We seem to value reality, not just pleasant experience.",
    source: "Robert Nozick, Anarchy, State, and Utopia (1974)"
  },
  {
    id: "p11", topic: "philosophy", title: "The Chinese room",
    body: "Searle imagined himself in a room following a rulebook for manipulating Chinese characters. Questions come in under the door, and the answers he passes back look perfect to native speakers. Yet he understands no Chinese.\n\nHis conclusion: running the right program is not enough for understanding, because manipulating symbols does not produce meaning. One reply is that the whole system of person, rulebook and room understands. Large language models have revived the debate.",
    takeaway: "Producing the right outputs may not amount to understanding.",
    source: "John Searle, “Minds, Brains, and Programs” (1980)"
  },
  {
    id: "p12", topic: "philosophy", title: "Mary’s room",
    body: "Mary is a scientist who knows every physical fact about colour vision but has spent her whole life in a black-and-white room. One day she walks out and sees a red tomato. Does she learn something new?\n\nIf she does, Jackson argued, then not all facts are physical facts, and physicalism is false. Critics reply that Mary gains a new ability, or a new way of knowing a fact she already knew. Jackson himself later changed his mind.",
    takeaway: "Knowing all the facts about red may not include knowing what red looks like.",
    source: "Frank Jackson, “Epiphenomenal Qualia” (1982)"
  },
  {
    id: "p13", topic: "philosophy", title: "The allegory of the cave",
    body: "Prisoners chained in a cave see only shadows on a wall and take them for reality. One escapes, is dazzled by the sun, and slowly learns to see real things. When he returns to free the others, they mock and threaten him.\n\nPlato’s story is about education as a painful turning toward the truth, and about the gap between appearance and reality. It also carries his worry that people who see further will be resented by those who do not.",
    takeaway: "What seems most real may be only a shadow of it.",
    source: "Plato, Republic, Book VII"
  },
  {
    id: "p14", topic: "philosophy", title: "Eudaimonia",
    body: "For Aristotle the highest good is eudaimonia, usually translated as happiness or flourishing. It is not a feeling but an activity: living well across a whole life, using reason and practising the virtues.\n\nVirtues are habits built by practice, and each sits between two vices: courage between cowardice and rashness, generosity between meanness and extravagance. You become brave by doing brave things.",
    takeaway: "A good life is something you do over time, not a mood you reach.",
    source: "Aristotle, Nicomachean Ethics"
  },
  {
    id: "p15", topic: "philosophy", title: "The dichotomy of control",
    body: "Epictetus, who had been enslaved, opens his handbook by sorting things into those up to us (our judgements, intentions and desires) and those not up to us (body, property, reputation, office). Distress comes from treating the second kind as if it were the first.\n\nThis is not passivity: you do your best at what is yours and accept the outcome. Albert Ellis cited Epictetus when developing the forerunner of cognitive behavioural therapy, built on the idea that our judgements about events upset us more than the events do.",
    takeaway: "Put your effort where you have control; accept the rest.",
    source: "Epictetus, Enchiridion (c. 125 CE)"
  },
  {
    id: "p16", topic: "philosophy", title: "Falsifiability",
    body: "Popper asked what separates science from pseudoscience. Not confirmation: astrology and psychoanalysis, he said, find confirming cases everywhere. A scientific theory takes a risk. It rules out certain observations and so could be shown false.\n\nEinstein’s prediction that starlight bends near the sun, tested in 1919, was risky; had it failed, the theory would have been in trouble. On this view science advances by bold conjectures and attempts to refute them, not by piling up confirmations.",
    takeaway: "A theory that nothing could refute explains nothing.",
    source: "Karl Popper, The Logic of Scientific Discovery (1934); Conjectures and Refutations (1963)"
  },
  {
    id: "p17", topic: "philosophy", title: "Paradigm shifts",
    body: "Kuhn argued that most science is “normal science”: solving puzzles within a shared paradigm of theories, methods and model examples. Anomalies build up, get explained away, and eventually cause a crisis. A revolution then replaces the paradigm, as when Copernican astronomy replaced Ptolemaic.\n\nRival paradigms can be hard to compare because they disagree on which questions matter and what counts as evidence. Economists still argue over whether the Keynesian and rational-expectations revolutions fit the pattern.",
    takeaway: "Science changes by switching frameworks, not only by steady accumulation.",
    source: "Thomas Kuhn, The Structure of Scientific Revolutions (1962)"
  },
  {
    id: "p18", topic: "philosophy", title: "Pascal’s wager",
    body: "If God exists, belief brings infinite reward; if not, you lose little. Since any positive probability times an infinite payoff is infinite, Pascal argued, the rational bet is to believe.\n\nObjections: many possible gods might reward conflicting beliefs; belief cannot simply be chosen; and infinite payoffs break expected-value reasoning, the same flaw behind the St Petersburg paradox. It remains an early example of decision theory under uncertainty.",
    takeaway: "Infinite stakes make expected-value reasoning behave strangely.",
    source: "Blaise Pascal, Pensées (1670)"
  },
  {
    id: "p19", topic: "philosophy", title: "The sorites paradox",
    body: "One grain of sand is not a heap. Adding one grain to something that is not a heap never makes a heap. Repeat the step and a million grains are still not a heap. Each premise seems true and the conclusion is false.\n\nVague words such as tall, bald and rich all invite the paradox. Proposed answers include sharp but unknowable boundaries, degrees of truth, and supervaluationism. In law and policy the problem appears whenever a vague standard needs a precise threshold.",
    takeaway: "Vague concepts resist sharp lines, yet we have to draw them anyway.",
    source: "Eubulides of Miletus (4th century BCE); Timothy Williamson, Vagueness (1994)"
  },
  {
    id: "p20", topic: "philosophy", title: "Newcomb’s problem",
    body: "A highly reliable predictor sets out two boxes. Box A holds £1,000. Box B holds £1 million if the predictor foresaw you taking only B, and nothing if it foresaw you taking both. The money is already in place. Do you take one box or both?\n\nDominance reasoning says take both: whatever is in B, you get £1,000 more. Expected-utility reasoning, given the predictor’s record, says take one. The puzzle divides causal from evidential decision theory, and people split roughly evenly.",
    takeaway: "Two respectable principles of rational choice can give opposite answers.",
    source: "Robert Nozick, “Newcomb’s Problem and Two Principles of Choice” (1969)"
  },
  {
    id: "p21", topic: "philosophy", title: "The harm principle",
    body: "Mill argued that the only legitimate reason for society to coerce an adult is to prevent harm to others. The person’s own good, physical or moral, is not enough. You may argue with them, but not compel them.\n\nThe principle still frames debates over drugs, seatbelts, sugar taxes and free speech. The hard questions are what counts as harm, and whether nudges that leave choice open escape the principle.",
    takeaway: "Choices that affect only yourself are your own business.",
    source: "John Stuart Mill, On Liberty (1859)"
  }
];
