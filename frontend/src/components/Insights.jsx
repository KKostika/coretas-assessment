function Insights({ insights }) {
  if (!insights) return null;

  return (
    <div
      style={{
        marginBottom: "20px",
        border: "1px solid #ddd",
        padding: "10px",
      }}
    >
      <h2>Insights</h2>

      <p>
        Top Spend:{" "}
        {insights.top_spend_campaign.name}
      </p>

      <p>
        Best CTR:{" "}
        {insights.best_ctr_campaign.name}
      </p>

      <p>
        Best Conversion Value:{" "}
        {insights.best_conversion_value_campaign.name}
      </p>
    </div>
  );
}

export default Insights;