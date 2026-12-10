function PlannerForm({
  objective,
  setObjective,
  budget,
  setBudget,
  categories,
  setCategories,
  previewPlan,
}) {
  return (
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
          setCategories(e.target.value)
        }
        placeholder="Product Categories"
      />

      <br />
      <br />

      <button onClick={previewPlan}>
        Preview Plan
      </button>
    </div>
  );
}

export default PlannerForm;