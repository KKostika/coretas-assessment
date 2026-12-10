import { useEffect, useState } from "react";

import PlannerForm from "./components/PlannerForm";
import PlanPreview from "./components/PlanPreview";
import Filters from "./components/Filters";
import Totals from "./components/Totals";
import Insights from "./components/Insights";
import CampaignTable from "./components/CampaignTable";

import {
  getCampaigns,
  getTotals,
  getInsights,
  previewCampaignPlan,
  createCampaigns,
} from "./services/api";

function App() {
  const [campaigns, setCampaigns] = useState([]);
  const [totals, setTotals] = useState(null);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] =useState("");

  const [platform, setPlatform] = useState("");
  const [campaignType, setCampaignType] =
    useState("");

  const [objective, setObjective] =
    useState("sales");

  const [budget, setBudget] =
    useState(100);

  const [categories, setCategories] =
    useState("running shoes");

  const [plan, setPlan] =
    useState(null);

  const [creating, setCreating] =
    useState(false);

  useEffect(() => {
    loadData();
  }, [platform]);

  async function loadData() {
    try {
      const [
        campaignsData,
        totalsData,
        insightsData,
      ] = await Promise.all([
        getCampaigns(platform),
        getTotals(),
        getInsights(),
      ]);

      setCampaigns(campaignsData);
      setTotals(totalsData);
      setInsights(insightsData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function handlePreviewPlan() {
    try {
      const planData =
        await previewCampaignPlan({
          objective,
          daily_budget: Number(
            budget
          ),
          product_categories:
            categories.split(","),
          country: "GR",
        });

      setPlan(planData);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleCreateCampaigns() {
    try {
      setCreating(true);

      await createCampaigns(plan);

      await loadData();

      alert(
        "Campaigns created successfully!"
      );
    } catch (error) {
      console.error(error);

      alert(
        "Failed to create campaigns"
      );
    } finally {
      setCreating(false);
    }
  }

  if (loading) {
    return <h2>Loading...</h2>;
  }

  let filteredCampaigns =
    campaigns.filter((campaign) => {
      const platformMatch =
        !platform ||
        campaign.platform ===
          platform;

      const typeMatch =
        !campaignType ||
        campaign.campaign_type ===
          campaignType;

      return (
        platformMatch &&
        typeMatch
      );
    });

    if (sortBy) {
      filteredCampaigns = [
        ...filteredCampaigns,
      ].sort(
        (a, b) =>
          (b[sortBy] || 0) -
          (a[sortBy] || 0)
  );
}

  return (
    <div style={{ padding: "20px" }}>
      <h1>Coretas Dashboard</h1>

      <PlannerForm
        objective={objective}
        setObjective={setObjective}
        budget={budget}
        setBudget={setBudget}
        categories={categories}
        setCategories={setCategories}
        previewPlan={
          handlePreviewPlan
        }
      />

      <PlanPreview
        plan={plan}
        creating={creating}
        createCampaigns={
          handleCreateCampaigns
        }
      />

      <Filters
        platform={platform}
        setPlatform={setPlatform}
        campaignType={campaignType}
        setCampaignType={setCampaignType}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <Totals totals={totals} />

      <Insights
        insights={insights}
      />

      <CampaignTable
        campaigns={
          filteredCampaigns
        }
      />
    </div>
  );
}

export default App;