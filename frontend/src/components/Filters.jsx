function Filters({
  platform,
  setPlatform,
  campaignType,
  setCampaignType,
  sortBy,
  setSortBy,
}) {
  return (
    <div
      style={{
        marginBottom: "20px",
        display: "flex",
        gap: "10px",
      }}
    >
      <select
        value={platform}
        onChange={(e) =>
          setPlatform(e.target.value)
        }
      >
        <option value="">All Platforms</option>

        <option value="google">
          Google
        </option>

        <option value="meta">
          Meta
        </option>
      </select>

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

      <select
        value={sortBy}
        onChange={(e) =>
          setSortBy(e.target.value)
        }
      >
        <option value="">
          No Sort
        </option>

        <option value="spend">
          Spend
        </option>

        <option value="impressions">
          Impressions
        </option>

        <option value="clicks">
          Clicks
        </option>

        <option value="ctr">
          CTR
        </option>

        <option value="conversion_value">
          Conversion Value
        </option>
      </select>
    </div>
  );
}

export default Filters;