import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [campaigns, setCampaigns] = useState([]);
  const [totals, setTotals] = useState(null);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);

  const [platform, setPlatform] = useState("");

  const [objective, setObjective] = useState("sales");
  const [budget, setBudget] = useState(100);
  const [categories, setCategories] =
    useState("running shoes");

  const [plan, setPlan] = useState(null);

  const [creating, setCreating] = useState(false);

  const [campaignType, setCampaignType] = useState("");


  useEffect(() => {
    loadData();
  }, [platform]);

  async function loadData() {
    try {
      const campaignsUrl = platform
        ? `http://127.0.0.1:8000/campaigns?platform=${platform}`
        : "http://127.0.0.1:8000/campaigns";

      const [
        campaignsResponse,
        totalsResponse,
        insightsResponse,
      ] = await Promise.all([
        axios.get(campaignsUrl),
        axios.get("http://127.0.0.1:8000/totals"),
        axios.get("http://127.0.0.1:8000/insights"),
      ]);

      setCampaigns(campaignsResponse.data);
      setTotals(totalsResponse.data);
      setInsights(insightsResponse.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function previewPlan() {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/planner/preview",
        {
          objective,
          daily_budget: Number(budget),
          product_categories:
            categories.split(","),
          country: "GR",
        }
      );

      setPlan(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function createCampaigns() {
  try {
    setCreating(true);

    await axios.post(
      "http://127.0.0.1:8000/create-campaigns",
      plan
    );

    await loadData();

    alert("Campaigns created successfully!");
  } catch (error) {
    console.error(error);

    alert("Failed to create campaigns");
  } finally {
    setCreating(false);
  }
}

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Coretas Dashboard</h1>

      <div
        style={{
          border: "1px solid #ddd",
          padding: "15px",
          marginBottom: "20px",
        }}
      >
        <h2>Create Campaigns</h2>

        <select
          value={objective}
          onChange={(e) =>
            setObjective(e.target.value)
          }
        >
          <option value="sales">
            Sales
          </option>

          <option value="leads">
            Leads
          </option>
        </select>

        <br />
        <br />

        <input
          type="number"
          value={budget}
          onChange={(e) =>
            setBudget(e.target.value)
          }
          placeholder="Daily Budget"
        />

        <br />
        <br />

        <input
          type="text"
          value={categories}
          onChange={(e) =>
            setCategories(
              e.target.value
            )
          }
          placeholder="Product Categories"
        />

        <br />
        <br />

        <button onClick={previewPlan}>
          Preview Plan
        </button>
      </div>

      {plan && (
        <div
          style={{
            border: "1px solid green",
            padding: "15px",
            marginBottom: "20px",
          }}
        >
          <h2>Plan Preview</h2>

          <pre>
            {JSON.stringify(
              plan,
              null,
              2
            )}
          </pre>
          <br />

          <button onClick={createCampaigns}>
            {creating ? "Creating..." : "Create All"}
          </button>
        </div>
      )}

      <div style={{ marginBottom: "20px" }}>
        <label>
          Platform Filter:
          {" "}
          <select
            value={platform}
            onChange={(e) =>
              setPlatform(
                e.target.value
              )
            }
          >
            <option value="">
              All
            </option>

            <option value="google">
              Google
            </option>

            <option value="meta">
              Meta
            </option>
          </select>
        </label>
        <select
  value={campaignType}
  onChange={(e) =>
    setCampaignType(e.target.value)
  }
>
  <option value="">All Types</option>

  <option value="search">
    Search
  </option>

  <option value="pmax">
    PMax
  </option>

  <option value="sales">
    Sales
  </option>

  <option value="leads">
    Leads
  </option>
</select>
      </div>

      {totals && (
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginBottom: "20px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <strong>Spend</strong>
            <p>€{totals.spend}</p>
          </div>

          <div>
            <strong>
              Impressions
            </strong>
            <p>
              {
                totals.impressions
              }
            </p>
          </div>

          <div>
            <strong>Clicks</strong>
            <p>{totals.clicks}</p>
          </div>

          <div>
            <strong>
              Conversions
            </strong>
            <p>
              {
                totals.conversions
              }
            </p>
          </div>

          <div>
            <strong>
              Conversion Value
            </strong>
            <p>
              €
              {
                totals.conversion_value
              }
            </p>
          </div>
        </div>
      )}

      {insights && (
        <div
          style={{
            marginBottom: "20px",
            border:
              "1px solid #ddd",
            padding: "10px",
          }}
        >
          <h2>Insights</h2>

          <p>
            Top Spend:
            {" "}
            {
              insights
                .top_spend_campaign
                .name
            }
          </p>

          <p>
            Best CTR:
            {" "}
            {
              insights
                .best_ctr_campaign
                .name
            }
          </p>

          <p>
            Best Conversion
            Value:
            {" "}
            {
              insights
                .best_conversion_value_campaign
                .name
            }
          </p>
        </div>
      )}

      <table
        border="1"
        cellPadding="10"
      >
        <thead>
          <tr>
            <th>
              Platform
            </th>
            <th>
              Campaign Name
            </th>
            <th>
              Campaign Type
            </th>
            <th>Status</th>
            <th>Spend</th>
            <th>
              Impressions
            </th>
            <th>Clicks</th>
            <th>CTR</th>
            <th>
              Conversion Value
            </th>
          </tr>
        </thead>

        <tbody>
          {campaigns.map(
            (campaign) => (
              <tr
                key={
                  campaign.id
                }
              >
                <td>
                  {
                    campaign.platform
                  }
                </td>

                <td>
                  {
                    campaign.campaign_name
                  }
                </td>

                <td>
                  {
                    campaign.campaign_type
                  }
                </td>

                <td>
                  {
                    campaign.status
                  }
                </td>

                <td>
                  {
                    campaign.spend
                  }
                </td>

                <td>
                  {
                    campaign.impressions
                  }
                </td>

                <td>
                  {
                    campaign.clicks
                  }
                </td>

                <td>
                  {(
                    campaign.ctr *
                    100
                  ).toFixed(
                    2
                  )}
                  %
                </td>

                <td>
                  {campaign.conversion_value ||
                    campaign.conversions}
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;