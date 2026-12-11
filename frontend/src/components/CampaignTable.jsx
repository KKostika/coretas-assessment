function CampaignTable({ campaigns }) {
  const totals = campaigns.reduce(
    (acc, campaign) => {
      acc.spend += campaign.spend || 0;
      acc.impressions +=
        campaign.impressions || 0;
      acc.clicks += campaign.clicks || 0;
      acc.conversionValue +=
        campaign.conversion_value || 0;

      return acc;
    },
    {
      spend: 0,
      impressions: 0,
      clicks: 0,
      conversionValue: 0,
    }
  );

  const totalCtr =
    totals.impressions > 0
      ? (
          (totals.clicks /
            totals.impressions) *
          100
        ).toFixed(2)
      : "0.00";

  return (
    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th>Platform</th>
          <th>Campaign Name</th>
          <th>Campaign Type</th>
          <th>Status</th>
          <th>Spend</th>
          <th>Impressions</th>
          <th>Clicks</th>
          <th>CTR</th>
          <th>Conversion Value</th>
        </tr>
      </thead>

      <tbody>
        {campaigns.map((campaign) => (
          <tr key={campaign.id}>
            <td>{campaign.platform}</td>

            <td>{campaign.campaign_name}</td>

            <td>{campaign.campaign_type}</td>

            <td>{campaign.status}</td>

            <td>€{campaign.spend}</td>

            <td>{campaign.impressions}</td>

            <td>{campaign.clicks}</td>

            <td>
              {(campaign.ctr * 100).toFixed(2)}
              %
            </td>

            <td>
              {campaign.conversion_value ||
                campaign.conversions}
            </td>
          </tr>
        ))}
      </tbody>

      <tfoot>
        <tr
          style={{
            fontWeight: "bold",
            backgroundColor:
              "#1f2937",
              color: "#ffffff",

          }}
        >
          <td>TOTAL</td>

          <td>-</td>

          <td>-</td>

          <td>-</td>

          <td>
            €{totals.spend.toFixed(2)}
          </td>

          <td>
            {totals.impressions}
          </td>

          <td>
            {totals.clicks}
          </td>

          <td>
            {totalCtr}%
          </td>

          <td>
            €{totals.conversionValue.toFixed(2)}
          </td>
        </tr>
      </tfoot>
    </table>
  );
}

export default CampaignTable;