function Filters({
  platform,
  setPlatform,
  campaignType,
  setCampaignType,
}) {
  return (
    <div
      style={{
        marginBottom: "20px",
      }}
    >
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

      {" "}

      <select
        value={campaignType}
        onChange={(e) =>
          setCampaignType(
            e.target.value
          )
        }
      >
        <option value="">
          All Types
        </option>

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
  );
}

export default Filters;