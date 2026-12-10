function Totals({ totals }) {
  if (!totals) return null;

  return (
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
        <strong>Impressions</strong>
        <p>{totals.impressions}</p>
      </div>

      <div>
        <strong>Clicks</strong>
        <p>{totals.clicks}</p>
      </div>

      <div>
        <strong>Conversions</strong>
        <p>{totals.conversions}</p>
      </div>

      <div>
        <strong>Conversion Value</strong>
        <p>€{totals.conversion_value}</p>
      </div>
    </div>
  );
}

export default Totals;