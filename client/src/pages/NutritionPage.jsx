import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import { SimpleChart } from "../components/SimpleChart.jsx";

const emptyEntry = {
  mealType: "breakfast",
  notes: "",
  items: [{ name: "", quantity: "", calories: 0, protein: 0, carbs: 0, fats: 0 }]
};

export function NutritionPage() {
  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState(emptyEntry);

  const loadEntries = () => api.get("/nutrition").then((data) => setEntries(data.entries));

  useEffect(() => {
    loadEntries();
  }, []);

  const handleItemChange = (index, key, value) => {
    const items = [...form.items];
    items[index] = { ...items[index], [key]: value };
    setForm({ ...form, items });
  };

  const submitEntry = async (event) => {
    event.preventDefault();
    await api.post("/nutrition", {
      ...form,
      items: form.items.filter((item) => item.name.trim())
    });
    setForm(emptyEntry);
    loadEntries();
  };

  const removeEntry = async (id) => {
    await api.delete(`/nutrition/${id}`);
    loadEntries();
  };

  const calorieChart = entries.slice(0, 6).reverse().map((entry) => ({
    label: entry.mealType,
    value: entry.items.reduce((sum, item) => sum + item.calories, 0)
  }));

  const totals = entries.reduce(
    (acc, entry) => {
      entry.items.forEach((item) => {
        acc.calories += item.calories || 0;
        acc.protein += item.protein || 0;
        acc.carbs += item.carbs || 0;
        acc.fats += item.fats || 0;
      });
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );

  return (
    <div className="page-grid content-stack">
      <section className="hero-card page-intro">
        <div className="content-stack">
          <p className="eyebrow">Nutrition tracker</p>
          <h2>Keep meals organized enough to see patterns, not just calories.</h2>
          <p>
            Log what you ate, keep macro detail nearby, and quickly review how your recent meals are
            stacking up.
          </p>
          <div className="hero-actions">
            <span className="chip">{entries.length} meal logs</span>
            <span className="chip">{totals.calories} kcal tracked</span>
          </div>
        </div>
        <div className="hero-insights">
          <article className="spotlight-card">
            <p className="eyebrow">Macro view</p>
            <h3>{totals.protein}g protein</h3>
            <p>
              {totals.carbs}g carbs and {totals.fats}g fats across recent logs.
            </p>
          </article>
        </div>
      </section>

      <section className="summary-grid">
        <article className="summary-card">
          <small>Total calories</small>
          <strong>{totals.calories}</strong>
          <p>Across loaded nutrition entries.</p>
        </article>
        <article className="summary-card">
          <small>Protein</small>
          <strong>{totals.protein}g</strong>
          <p>Helpful for recovery and satiety.</p>
        </article>
        <article className="summary-card">
          <small>Meal logs</small>
          <strong>{entries.length}</strong>
          <p>Use consistent logging to improve the picture.</p>
        </article>
      </section>

      <div className="split-grid">
        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Log Meal</h2>
              <p className="panel-subtitle">Capture foods, amounts, and macros in one pass.</p>
            </div>
            <span className="section-badge">Entry</span>
          </div>
          <form className="form-grid" onSubmit={submitEntry}>
            <label>
              Meal Type
              <select value={form.mealType} onChange={(e) => setForm({ ...form, mealType: e.target.value })}>
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
                <option value="snack">Snack</option>
              </select>
            </label>
            <div className="section-row">
              <div>
                <p className="eyebrow">Food items</p>
                <h3>Break the meal into parts.</h3>
              </div>
              <button
                type="button"
                className="ghost-button"
                onClick={() =>
                  setForm({
                    ...form,
                    items: [...form.items, { name: "", quantity: "", calories: 0, protein: 0, carbs: 0, fats: 0 }]
                  })
                }
              >
                Add Food Item
              </button>
            </div>
            {form.items.map((item, index) => (
              <div className="exercise-card" key={`${index}-${item.name}`}>
                <div className="section-row">
                  <strong>Item {index + 1}</strong>
                  <span className="chip">{form.mealType}</span>
                </div>
                <div className="mini-grid nutrition-grid">
                  <input
                    placeholder="Food"
                    value={item.name}
                    onChange={(e) => handleItemChange(index, "name", e.target.value)}
                  />
                  <input
                    placeholder="Quantity"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(index, "quantity", e.target.value)}
                  />
                  <input
                    placeholder="Calories"
                    type="number"
                    value={item.calories}
                    onChange={(e) => handleItemChange(index, "calories", Number(e.target.value))}
                  />
                  <input
                    placeholder="Protein"
                    type="number"
                    value={item.protein}
                    onChange={(e) => handleItemChange(index, "protein", Number(e.target.value))}
                  />
                  <input
                    placeholder="Carbs"
                    type="number"
                    value={item.carbs}
                    onChange={(e) => handleItemChange(index, "carbs", Number(e.target.value))}
                  />
                  <input
                    placeholder="Fats"
                    type="number"
                    value={item.fats}
                    onChange={(e) => handleItemChange(index, "fats", Number(e.target.value))}
                  />
                </div>
              </div>
            ))}
            <label>
              Notes
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows="4" />
            </label>
            <button type="submit">Save Meal</button>
          </form>
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Nutrition Insights</h2>
              <p className="panel-subtitle">Recent meal energy at a glance.</p>
            </div>
            <span className="section-badge">Insights</span>
          </div>
          <SimpleChart title="Calories by Meal" data={calorieChart} keyName="Calories" suffix=" kcal" />
          <div className="list-stack">
            {entries.map((entry) => (
              <article className="list-card" key={entry._id}>
                <div className="row-between">
                  <div>
                    <h3>{entry.mealType}</h3>
                    <p>{entry.items.map((item) => item.name).join(", ")}</p>
                  </div>
                  <button type="button" className="ghost-button" onClick={() => removeEntry(entry._id)}>
                    Delete
                  </button>
                </div>
                <div className="tag-row">
                  {entry.items.slice(0, 3).map((item) => (
                    <span key={item.name} className="chip">
                      {item.name}
                    </span>
                  ))}
                </div>
              </article>
            ))}
            {!entries.length ? (
              <div className="empty-state">
                <p>No nutrition entries yet.</p>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  );
}
