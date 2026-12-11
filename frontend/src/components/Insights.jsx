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
        {
          insights
            .best_conversion_value_campaign
            .name
        }
      </p>

      {insights.low_ctr_insight && (
        <>
          <hr />

          <h3>
            Performance Alert
          </h3>

          <p>
            <strong>Issue:</strong>{" "}
            {
              insights
                .low_ctr_insight.issue
            }
          </p>

          <p>
            <strong>
              Suggestion:
            </strong>{" "}
            {
              insights
                .low_ctr_insight
                .suggestion
            }
          </p>

          <p>
            <strong>Reason:</strong>{" "}
            {
              insights
                .low_ctr_insight
                .reason
            }
          </p>
        </>
      )}
    </div>
  );
}

export default Insights;