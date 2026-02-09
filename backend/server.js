import express from "express";
import cors from "cors";
import "dotenv/config";
import supabase from "./supabase.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("FinEcho backend running");
});

app.post("/api/summary", async (req, res) => {
  const d = req.body;

  console.log("Received summary:", d);

  const { data, error } = await supabase
    .from("summaries")
    .insert([
      {
        call_id: d.callId,
        summary: d.summary,
        goals: d.goals,
        risk_level: d.riskLevel,
        sip_type: d.sip.type,
        sip_amount: d.sip.amount,
        sip_category: d.sip.category,
        risk_explained: d.sip.riskExplained,
        client_response: d.clientResponse,
        compliance: d.compliance,
      },
    ])
    .select(); // 👈 IMPORTANT

  console.log("Supabase data:", data);
  console.log("Supabase error:", error);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json({
    success: true,
    data,
  });
});

app.get("/api/summaries", async (req, res) => {
  const { data, error } = await supabase
    .from("summaries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});
app.get("/api/dashboard/summary", async (req, res) => {
  try {
    // TEMP: static data (replace with Supabase later)
    res.json({
      totalCalls: 124,
      summariesGenerated: 98,
      complianceWarnings: 6,
      successfulCalls: 92
    });
  } catch (err) {
    res.status(500).json({ error: "Dashboard data failed" });
  }
});




const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
