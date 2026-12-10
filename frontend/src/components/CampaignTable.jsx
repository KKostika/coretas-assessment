function CampaignTable({ campaigns }) {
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

            <td>{campaign.spend}</td>

            <td>{campaign.impressions}</td>

            <td>{campaign.clicks}</td>

            <td>
              {(campaign.ctr * 100).toFixed(2)}%
            </td>

            <td>
              {campaign.conversion_value ||
                campaign.conversions}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default CampaignTable;