function PlanPreview({
  plan,
  creating,
  createCampaigns,
}) {
  if (!plan) return null;

  return (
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

      <button
        onClick={createCampaigns}
      >
        {creating
          ? "Creating..."
          : "Create All"}
      </button>
    </div>
  );
}

export default PlanPreview;