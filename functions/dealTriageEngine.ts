// Deal Intelligence Command Center — Full Pipeline Backend Function
// Powers the 7-stage deal intelligence analysis

interface DealData {
  propertyAddress?: string;
  propertyType?: string;
  arv?: number;
  asIsValue?: number;
  repairCosts?: number;
  mortgageBalance?: number;
  monthlyPayment?: number;
  mortgageRate?: number;
  loanType?: string;
  sellerAskingPrice?: number;
  sellerName?: string;
  sellerMotivation?: string;
  sellerUrgency?: string;
  sellerTimeline?: string;
  knownLiens?: string;
  occupancy?: string;
  notes?: string;
  dealType?: string;
  dealValue?: number;
}

Deno.serve(async (req) => {
  try {
    const body = await req.json();
    const dealData: DealData = body.dealData || body;

    // STAGE 1: Deal Triage
    const arv = dealData.arv || 0;
    const asIs = dealData.asIsValue || 0;
    const mortgage = dealData.mortgageBalance || 0;
    const repairs = dealData.repairCosts || 0;
    const grossEquity = asIs - mortgage;
    const equityPct = asIs > 0 ? (grossEquity / asIs) * 100 : 0;

    let equityClass = "Thin";
    if (equityPct > 50) equityClass = "Free & Clear";
    else if (equityPct > 30) equityClass = "Strong";
    else if (equityPct > 15) equityClass = "Moderate";

    const motivationMap: Record<string, number> = { "desperate": 10, "high": 7, "medium": 5, "low": 2 };
    const urgencyScore = motivationMap[(dealData.sellerUrgency || "medium").toLowerCase()] || 5;

    const motivationDrivers: string[] = [];
    const mot = (dealData.sellerMotivation || "").toLowerCase();
    if (mot.includes("divorce") || mot.includes("separat")) motivationDrivers.push("Life Transition");
    if (mot.includes("tired") || mot.includes("landlord") || mot.includes("burnout")) motivationDrivers.push("Landlord Fatigue");
    if (mot.includes("foreclos") || mot.includes("behind") || mot.includes("default")) motivationDrivers.push("Financial Distress");
    if (mot.includes("relocat") || mot.includes("moving") || mot.includes("job")) motivationDrivers.push("Relocation");
    if (mot.includes("inherit") || mot.includes("probate")) motivationDrivers.push("Inherited Property");
    if (motivationDrivers.length === 0) motivationDrivers.push("General Sale");

    const riskFlags: string[] = [];
    if (!dealData.mortgageBalance || dealData.mortgageBalance === 0) riskFlags.push("Missing mortgage balance — critical data gap");
    if (equityPct < 10) riskFlags.push("Thin equity — limited creative finance options");
    if (dealData.knownLiens && dealData.knownLiens.toLowerCase() !== "none") riskFlags.push(`Known liens: ${dealData.knownLiens}`);
    if (repairs > asIs * 0.3) riskFlags.push("High repair ratio — verify rehab estimates");
    if (!dealData.arv) riskFlags.push("ARV not provided");
    if (dealData.loanType && dealData.loanType.toLowerCase().includes("fha")) riskFlags.push("FHA loan — due-on-sale risk");

    const dealScore = Math.round(
      Math.min(equityPct / 2, 40) + urgencyScore * 4 + 
      (asIs > 0 ? Math.max(0, 20 - (repairs / asIs) * 40) : 10) + 
      Math.max(0, 20 - riskFlags.length * 4)
    );

    let verdict = "ANALYZE";
    if (dealScore >= 65 && equityPct > 15 && urgencyScore >= 5) verdict = "PROCEED";
    if (dealScore < 35 || equityPct < 5) verdict = "KILL";

    // STAGE 2: Power Mapping
    const counterpartyDeps: string[] = [];
    if (dealData.sellerUrgency && ["high", "desperate"].includes(dealData.sellerUrgency.toLowerCase())) counterpartyDeps.push("Time pressure — seller needs to close fast");
    if (mortgage > 0) counterpartyDeps.push("Ongoing mortgage obligations — carrying costs pressure");
    if (dealData.occupancy === "vacant") counterpartyDeps.push("Vacant property — holding costs with no income");

    const myDeps: string[] = [];
    if (dealData.dealValue && dealData.dealValue > 500000) myDeps.push("Significant capital commitment required");

    const leverageSources: { source: string; strength: number }[] = [];
    if (dealData.sellerUrgency === "desperate") leverageSources.push({ source: "Seller desperation", strength: 9 });
    if (dealData.sellerUrgency === "high") leverageSources.push({ source: "Seller urgency", strength: 7 });
    if (dealData.occupancy === "vacant") leverageSources.push({ source: "Vacancy carrying costs", strength: 6 });
    if (mortgage > asIs * 0.7 && asIs > 0) leverageSources.push({ source: "High LTV — seller needs creative solution", strength: 8 });

    const powerHolder = counterpartyDeps.length > myDeps.length ? "You hold the power — seller is more dependent" : counterpartyDeps.length < myDeps.length ? "Seller holds more power — proceed carefully" : "Balanced — leverage must be created through structure";

    // STAGE 3: Counterparty Profiling
    const emotionalDrivers: { driver: string; confidence: number }[] = [];
    if (mot.includes("divorce") || mot.includes("separat")) {
      emotionalDrivers.push({ driver: "Relief-seeking — wants to be done with the situation", confidence: 0.85 });
    }
    if (mot.includes("tired") || mot.includes("landlord") || mot.includes("burnout")) {
      emotionalDrivers.push({ driver: "Exhaustion — wants to stop dealing with the property", confidence: 0.8 });
    }
    if (mot.includes("foreclos") || mot.includes("behind") || mot.includes("default")) {
      emotionalDrivers.push({ driver: "Fear — facing financial loss", confidence: 0.9 });
    }
    if (mot.includes("inherit") || mot.includes("estate")) {
      emotionalDrivers.push({ driver: "Closure — wants to settle the estate", confidence: 0.75 });
    }
    if (emotionalDrivers.length === 0) emotionalDrivers.push({ driver: "Unknown — needs direct conversation", confidence: 0.2 });

    const cognitiveBiases: string[] = [];
    if (dealData.sellerAskingPrice && arv && dealData.sellerAskingPrice > arv) cognitiveBiases.push("Anchoring bias — asking price above market");
    if (mot.includes("inherit")) cognitiveBiases.push("Endowment effect — emotional attachment");
    cognitiveBiases.push("Loss aversion — fears losing more than desires gaining");

    const fearDominant = mot.includes("foreclos") || mot.includes("divorce") || dealData.sellerUrgency === "desperate";
    const dominantMode = fearDominant ? "Fear-dominant" : "Mixed — fear of loss + desire for gain";

    // STAGE 4: Deal Structuring
    const structures: any[] = [];
    if (mortgage > 0 && equityPct > 5) {
      structures.push({ name: "Subject-To Existing Mortgage", viabilityScore: equityPct > 20 ? 8 : 5, terms: [`Purchase: $${(mortgage + repairs * 0.5).toLocaleString()}`, `Monthly: $${(dealData.monthlyPayment || 0).toLocaleString()}`, `Exit: 12-36 months`] });
    }
    if (equityPct > 15) {
      structures.push({ name: "Seller Financing (Wrap)", viabilityScore: equityPct > 30 ? 9 : 6, terms: [`Purchase: $${(asIs * 0.85).toLocaleString()}`, `Rate: ${(dealData.mortgageRate || 4) + 2}%`, `5-year balloon`] });
    }
    if (equityPct > 10 && repairs < 20000) {
      structures.push({ name: "Lease Option", viabilityScore: equityPct > 20 ? 7 : 4, terms: [`Option price: $${arv.toLocaleString()}`, `Consideration: $${Math.round(arv * 0.03).toLocaleString()}`, `12-month option`] });
    }
    if (equityPct > 30) {
      structures.push({ name: "Cash + Subject-To", viabilityScore: 9, terms: [`Cash to seller: $${Math.max(0, asIs - mortgage - asIs * 0.1).toLocaleString()}`, `Subject-to: $${mortgage.toLocaleString()}`, `Refinance: 12-24 months`] });
    }

    // STAGE 5: Go/No-Go Decision
    const criteria = [
      { criterion: "Equity Position", status: equityPct > 15 ? "PASS" : equityPct > 5 ? "CONDITIONAL" : "FAIL", detail: `${Math.round(equityPct * 10) / 10}% equity — ${equityClass}` },
      { criterion: "Seller Motivation", status: urgencyScore >= 5 ? "PASS" : "CONDITIONAL", detail: `Urgency: ${urgencyScore}/10 — ${motivationDrivers.join(", ")}` },
      { criterion: "Power Position", status: powerHolder.includes("You hold") ? "PASS" : powerHolder.includes("Balanced") ? "CONDITIONAL" : "FAIL", detail: powerHolder },
      { criterion: "Counterparty Psychology", status: emotionalDrivers[0]?.confidence > 0.5 ? "PASS" : "CONDITIONAL", detail: emotionalDrivers[0]?.driver || "Not assessed" },
      { criterion: "Deal Structure", status: structures.length > 0 ? "PASS" : "FAIL", detail: structures[0]?.name || "No viable structures" },
      { criterion: "Risk Profile", status: riskFlags.length <= 2 ? "PASS" : riskFlags.length <= 4 ? "CONDITIONAL" : "FAIL", detail: `${riskFlags.length} risk flags` },
    ];

    const passCount = criteria.filter(c => c.status === "PASS").length;
    const failCount = criteria.filter(c => c.status === "FAIL").length;
    const conditionalCount = criteria.filter(c => c.status === "CONDITIONAL").length;

    let goVerdict = "NO-GO";
    if (failCount === 0 && passCount >= 4) goVerdict = "GO";
    else if (failCount === 0 && conditionalCount <= 2) goVerdict = "GO WITH CONDITIONS";
    else if (failCount <= 1) goVerdict = "CONDITIONAL GO";

    return new Response(JSON.stringify({
      success: true,
      pipeline: {
        stage: "COMPLETE",
        triage: {
          verdict,
          equityPosition: { grossEquity, equityPercent: Math.round(equityPct * 10) / 10, classification: equityClass },
          sellerMotivation: { classification: motivationDrivers.join(", "), urgencyScore, motivationDrivers },
          riskFlags,
          dealScore,
          recommendation: verdict === "PROCEED" ? "Proceed with full analysis pipeline." : verdict === "KILL" ? "Does not meet minimum thresholds." : "Gather more information before proceeding.",
        },
        powerMap: {
          powerPosition: powerHolder,
          counterpartyDependencies: counterpartyDeps,
          myDependencies: myDeps,
          leverageSources: leverageSources.sort((a, b) => b.strength - a.strength),
          batnaAssessment: { seller: dealData.sellerUrgency === "desperate" ? "Weak" : dealData.sellerUrgency === "high" ? "Moderate" : "Unknown", buyer: "Walk away — no obligation" },
        },
        counterpartyProfile: {
          dominantEmotionalDriver: emotionalDrivers[0],
          allEmotionalDrivers: emotionalDrivers,
          cognitiveBiases,
          dominantMode,
          trustVelocity: dealData.sellerUrgency === "desperate" ? 8 : dealData.sellerUrgency === "high" ? 6 : 4,
          influenceRecommendations: fearDominant 
            ? ["Lead with relief — position offer as exit from problem", "Use certainty language — 'I can close in 14 days'", "Avoid aggressive negotiation — they need safety, not pressure"]
            : ["Map both fear and greed drivers", "Mirror their language to build rapport", "Ask 'What would make this a good outcome?' before discussing price"],
        },
        dealStructure: {
          structures: structures.sort((a, b) => b.viabilityScore - a.viabilityScore),
          recommended: structures[0]?.name || "No viable creative structures",
          capitalNeeded: Math.min(mortgage * 0.1, 25000) + repairs,
          expectedROI: arv > 0 ? Math.round(((arv - mortgage - repairs - 10000) / Math.max(1, repairs + 5000)) * 100) : 0,
        },
        goNoGo: {
          verdict: goVerdict,
          criteria,
          summary: { pass: passCount, conditional: conditionalCount, fail: failCount, totalScore: Math.round((passCount / criteria.length) * 100) },
          conditions: criteria.filter(c => c.status !== "PASS").map(c => `${c.criterion}: ${c.detail}`),
        },
      },
    }), { headers: { "Content-Type": "application/json" } });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500, headers: { "Content-Type": "application/json" } });
  }
});
