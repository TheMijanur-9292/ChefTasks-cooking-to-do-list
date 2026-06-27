"use client";

import React, { useState, useEffect } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { getMockMealPlan } from "../utils/mockData";
import styles from "./page.module.css";
import {
  ChefHat,
  Plus,
  Trash2,
  Play,
  RotateCcw,
  Key,
  CheckCircle,
  HelpCircle,
  AlertCircle,
  TrendingDown,
  DollarSign,
  Coffee,
  Sun,
  Moon,
  ArrowRight,
  RefreshCw,
  Info
} from "lucide-react";

export default function Home() {
  // --- Local Storage Persisted States ---
  const [activePlan, setActivePlan] = useLocalStorage("cheftasks_active_plan", null);
  const [swappedSubs, setSwappedSubs] = useLocalStorage("cheftasks_swapped_subs", []);

  // --- Local Form Inputs ---
  const [schedule, setSchedule] = useState("Workday (Busy)");
  const [diet, setDiet] = useState("None");
  const [targetBudget, setTargetBudget] = useState(25);
  const [fridgeItems, setFridgeItems] = useState("");

  // --- Client-Only UI States ---
  const [activeTab, setActiveTab] = useState("meals"); // 'meals' or 'grocery'
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isClientMounted, setIsClientMounted] = useState(false);

  // Hydration safety
  useEffect(() => {
    setIsClientMounted(true);
  }, []);

  if (!isClientMounted) {
    return (
      <div style={{ display: "flex", height: "100vh", alignItems: "center", justifyContent: "center", backgroundColor: "#0e1110", color: "#9ca3af", fontFamily: "var(--font-sans)" }}>
        <ChefHat size={48} className={styles.brandIcon} style={{ marginRight: 16 }} />
        <span>Loading ChefTasks meal planner...</span>
      </div>
    );
  }

  // --- Handlers: Generation ---
  const handleGenerate = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Run real AI generation through server route (using Groq in .env.local)
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          schedule,
          diet,
          budget: Number(targetBudget),
          fridgeItems
        })
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || `Server responded with status ${res.status}`);
      }

      const plan = await res.json();
      
      // Ensure steps have checkbox status initialized
      if (plan.mealPlan) {
        Object.keys(plan.mealPlan).forEach((mealKey) => {
          plan.mealPlan[mealKey].completedSteps = [];
        });
      }
      
      setActivePlan(plan);
      setSwappedSubs([]); // reset swaps
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to generate plan. Please verify the Groq key is set in .env.local");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPlan = () => {
    if (confirm("Are you sure you want to clear your current meal plan?")) {
      setActivePlan(null);
      setSwappedSubs([]);
      setError("");
    }
  };

  // --- Handlers: Checklists Toggles ---
  const toggleStepCompleted = (mealKey, stepIndex) => {
    if (!activePlan) return;
    
    const updated = { ...activePlan };
    const currentCompleted = updated.mealPlan[mealKey].completedSteps || [];
    
    if (currentCompleted.includes(stepIndex)) {
      updated.mealPlan[mealKey].completedSteps = currentCompleted.filter((i) => i !== stepIndex);
    } else {
      updated.mealPlan[mealKey].completedSteps = [...currentCompleted, stepIndex];
    }
    
    setActivePlan(updated);
  };

  const toggleGroceryChecked = (ingId) => {
    if (!activePlan) return;
    
    const updated = { ...activePlan };
    updated.groceryList = updated.groceryList.map((item) => {
      if (item.id === ingId) {
        return { ...item, checked: !item.checked };
      }
      return item;
    });
    
    setActivePlan(updated);
  };

  // --- Handlers: Substitutions Swapping ---
  const handleSwapIngredient = (subId) => {
    if (swappedSubs.includes(subId)) return; // already swapped
    setSwappedSubs([...swappedSubs, subId]);
  };

  // --- Dynamic Mappings & Render Transformations (ON THE FLY) ---
  const getDynamicGroceryAndBudget = () => {
    if (!activePlan) return { groceryList: [], totalCost: 0 };

    let currentGrocery = JSON.parse(JSON.stringify(activePlan.groceryList));
    let costAdjustment = 0;

    // Apply any active swaps
    swappedSubs.forEach((subId) => {
      const sub = activePlan.substitutions.find((s) => s.id === subId);
      if (sub) {
        costAdjustment += sub.costDifference;
        // Replace the item name in groceryList
        currentGrocery = currentGrocery.map((item) => {
          if (item.name.toLowerCase() === sub.original.toLowerCase()) {
            return {
              ...item,
              name: `${sub.substitute} (Swapped)`,
              cost: parseFloat(Math.max(0, item.cost + sub.costDifference).toFixed(2))
            };
          }
          return item;
        });
      }
    });

    // Sum total cost
    const baseCost = activePlan.groceryList.reduce((acc, curr) => acc + (curr.cost || 0), 0);
    const totalCost = parseFloat((baseCost + costAdjustment).toFixed(2));

    return { groceryList: currentGrocery, totalCost };
  };

  const { groceryList: displayedGrocery, totalCost } = getDynamicGroceryAndBudget();

  // Helper to replace substituted words in steps text dynamically
  const getDynamicStepText = (text) => {
    if (!activePlan || swappedSubs.length === 0) return text;
    let modifiedText = text;
    swappedSubs.forEach((subId) => {
      const sub = activePlan.substitutions.find((s) => s.id === subId);
      if (sub) {
        // Simple case-insensitive replacement
        const regex = new RegExp(sub.original, "gi");
        modifiedText = modifiedText.replace(regex, sub.substitute);
      }
    });
    return modifiedText;
  };

  // --- Budget Feasibility Metrics ---
  const budgetRatio = targetBudget > 0 ? totalCost / targetBudget : 0;
  let feasibilityStatus = "green"; // green, amber, red
  let feasibilityText = "Under Budget — Feasible";

  if (totalCost > targetBudget * 1.15) {
    feasibilityStatus = "red";
    feasibilityText = "Over Budget";
  } else if (totalCost > targetBudget) {
    feasibilityStatus = "amber";
    feasibilityText = "Slightly Over Budget";
  }

  return (
    <div className={styles.dashboard}>
      {/* LEFT SIDEBAR: Questionnaire Panel */}
      <aside className={styles.leftPanel}>
        <div className={styles.brand}>
          <ChefHat size={32} strokeWidth={2.5} className={styles.brandIcon} />
          <span className={styles.brandTitle}>ChefTasks AI</span>
        </div>

        {/* Questionnaire Form */}
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>My Day Questionnaire</h3>
        </div>

        <form onSubmit={handleGenerate} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>How is your day looking?</label>
            <select
              className={styles.formSelect}
              value={schedule}
              onChange={(e) => setSchedule(e.target.value)}
            >
              <option value="Workday (Busy)">Workday (Busy - fast meals)</option>
              <option value="Weekend (Relaxed)">Weekend (Relaxed - slower gourmet)</option>
              <option value="Gym Day (High Energy)">Gym Day (Post-workout prep)</option>
              <option value="Holiday (Social)">Holiday (Social / Hosting)</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Dietary Preferences</label>
            <select
              className={styles.formSelect}
              value={diet}
              onChange={(e) => setDiet(e.target.value)}
            >
              <option value="None">No Restrictions</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Vegan">Vegan</option>
              <option value="Keto">Keto (Low Carb)</option>
              <option value="High Protein">High Protein</option>
              <option value="Gluten-Free">Gluten-Free</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Target Daily Food Budget ($)</label>
            <input
              type="number"
              min="1"
              max="200"
              className={styles.formInput}
              value={targetBudget}
              onChange={(e) => setTargetBudget(Number(e.target.value))}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Fridge items to use up (Optional)</label>
            <textarea
              rows="3"
              placeholder="e.g. spinach, chicken, sour cream"
              className={styles.formTextarea}
              value={fridgeItems}
              onChange={(e) => setFridgeItems(e.target.value)}
            />
          </div>

          <button type="submit" disabled={isLoading} className={styles.submitBtn}>
            {isLoading ? (
              <>
                <RefreshCw className="animate-spin" size={18} />
                <span>Cooking up Plan...</span>
              </>
            ) : (
              <>
                <ChefHat size={18} />
                <span>Generate Cooking To-Do</span>
              </>
            )}
          </button>
        </form>

        {activePlan && (
          <button
            onClick={handleResetPlan}
            className={styles.sidebarBtn}
            style={{
              marginTop: 10,
              backgroundColor: "transparent",
              color: "#f87171",
              borderColor: "#7f1d1d",
              padding: "10px",
              borderRadius: "8px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              border: "1px solid"
            }}
          >
            <Trash2 size={16} />
            <span>Reset Active Plan</span>
          </button>
        )}
      </aside>

      {/* RIGHT WORKSPACE */}
      <main className={styles.mainWorkspace}>
        {error && (
          <div
            style={{
              backgroundColor: "rgba(239, 68, 68, 0.1)",
              border: "1px solid rgba(239, 68, 68, 0.3)",
              color: "#f87171",
              padding: 16,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              gap: 12
            }}
          >
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {isLoading ? (
          <div className={styles.generatingCard}>
            <div className={styles.loaderRing} />
            <h2 className={styles.welcomeTitle}>Assembling Culinary Roadmap...</h2>
            <p className={styles.welcomeText}>
              Consulting dietary guides, matching preparation times to your schedule, listing ingredients, and running budget checks.
            </p>
          </div>
        ) : activePlan ? (
          <>
            {/* Header section */}
            <div className={styles.planHeader}>
              <div className={styles.planTitleBlock}>
                <h1 className={styles.planTitle}>My Cooking Blueprint</h1>
                <p className={styles.planSubtitle}>
                  Tailored for a <strong style={{ color: "#10b981" }}>{schedule}</strong> •{" "}
                  <strong style={{ color: "#10b981" }}>{diet} Diet</strong>
                </p>
              </div>
            </div>

            {/* Dashboard content grid */}
            <div className={styles.planGrid}>
              
              {/* Left Column: Tasks Workspace */}
              <div className={styles.workspaceCard}>
                <div className={styles.tabs}>
                  <button
                    className={`${styles.tabBtn} ${activeTab === "meals" ? styles.activeTabBtn : ""}`}
                    onClick={() => setActiveTab("meals")}
                  >
                    B / L / D Recipes Checklist
                  </button>
                  <button
                    className={`${styles.tabBtn} ${activeTab === "grocery" ? styles.activeTabBtn : ""}`}
                    onClick={() => setActiveTab("grocery")}
                  >
                    Grocery Checklist ({displayedGrocery.filter((g) => g.checked).length}/{displayedGrocery.length})
                  </button>
                </div>

                {/* Tab 1: Meal Plan details & steps checklist */}
                {activeTab === "meals" && (
                  <div className={styles.mealPlanSection}>
                    {["breakfast", "lunch", "dinner"].map((mealKey) => {
                      const meal = activePlan.mealPlan[mealKey];
                      if (!meal) return null;
                      const completedList = meal.completedSteps || [];

                      return (
                        <div key={mealKey} className={styles.mealCard}>
                          <div className={styles.mealHeader}>
                            <div className={styles.mealLabelRow}>
                              <span className={styles.mealLabel}>{mealKey}</span>
                              <h3 className={styles.mealTitle}>{meal.name}</h3>
                            </div>
                            <span className={styles.mealCostBadge}>Est: ${meal.cost.toFixed(2)}</span>
                          </div>
                          <p className={styles.mealDescription}>{meal.description}</p>

                          <div>
                            <h4 className={styles.stepTitle}>Prep & Cooking Steps To-Do</h4>
                            <div className={styles.stepsList}>
                              {meal.steps.map((step, idx) => {
                                const isDone = completedList.includes(idx);
                                return (
                                  <div
                                    key={idx}
                                    className={`${styles.stepItem} ${isDone ? styles.stepCompleted : ""}`}
                                    onClick={() => toggleStepCompleted(mealKey, idx)}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={isDone}
                                      readOnly
                                      className={styles.checkbox}
                                    />
                                    <span className={styles.stepText}>{getDynamicStepText(step)}</span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Tab 2: Unified Grocery Checklist */}
                {activeTab === "grocery" && (
                  <div>
                    <div className={styles.groceryHeader}>
                      <span className={styles.groceryTitle}>Ingredients Shopping List</span>
                      <p className={styles.helperText}>Check off items as you shop or verify in your pantry.</p>
                    </div>

                    {displayedGrocery.length === 0 ? (
                      <div className={styles.welcomeText}>No grocery items generated.</div>
                    ) : (
                      <div className={styles.groceryList}>
                        {displayedGrocery.map((item) => (
                          <div
                            key={item.id}
                            className={`${styles.groceryItem} ${item.checked ? styles.groceryItemChecked : ""}`}
                            onClick={() => toggleGroceryChecked(item.id)}
                          >
                            <input
                              type="checkbox"
                              checked={item.checked}
                              readOnly
                              className={styles.checkbox}
                            />
                            <div className={styles.groceryDetails}>
                              <span className={styles.groceryName}>{item.name}</span>
                              <span className={styles.groceryMeta}>{item.amount}</span>
                            </div>
                            <span className={styles.groceryCost}>${item.cost.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Right Column: Feasibility & Substitutions Panel */}
              <div className={styles.rightPanel}>
                
                {/* Card 1: Budget Feasibility Tracker */}
                <div className={styles.card}>
                  <h3 className={styles.cardTitle}>
                    <DollarSign size={18} />
                    <span>Budget Feasibility</span>
                  </h3>

                  <div className={styles.budgetComparison}>
                    <div className={styles.budgetRow}>
                      <span className={styles.budgetLabel}>Target Budget:</span>
                      <span className={styles.budgetValue}>${targetBudget.toFixed(2)}</span>
                    </div>

                    <div className={styles.budgetRow}>
                      <span className={styles.budgetLabel}>Estimated Cost:</span>
                      <span className={styles.budgetValue} style={{ color: feasibilityStatus === "red" ? "#ef4444" : feasibilityStatus === "amber" ? "#f59e0b" : "#10b981" }}>
                        ${totalCost.toFixed(2)}
                      </span>
                    </div>

                    <div className={styles.budgetMeterBg}>
                      <div
                        className={`${styles.budgetMeterFill} ${
                          feasibilityStatus === "red"
                            ? styles.statusRed
                            : feasibilityStatus === "amber"
                            ? styles.statusAmber
                            : styles.statusGreen
                        }`}
                        style={{ width: `${Math.min(100, budgetRatio * 100)}%` }}
                      />
                    </div>

                    <div
                      className={`${styles.statusCard} ${
                        feasibilityStatus === "red"
                          ? styles.statusCardRed
                          : feasibilityStatus === "amber"
                          ? styles.statusCardAmber
                          : styles.statusCardGreen
                      }`}
                    >
                      <AlertCircle size={16} />
                      <span>{feasibilityText}</span>
                    </div>
                  </div>

                  {activePlan.budgetTips && activePlan.budgetTips.length > 0 && (
                    <div style={{ marginTop: 8 }}>
                      <h4 className={styles.stepTitle} style={{ marginBottom: 10 }}>Saving Recommendations</h4>
                      <ul className={styles.budgetTipsList}>
                        {activePlan.budgetTips.map((tip, idx) => (
                          <li key={idx} className={styles.budgetTipItem}>
                            <TrendingDown size={14} className={styles.tipIcon} />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Card 2: Interactive Substitutions Swap Panel */}
                <div className={styles.card}>
                  <h3 className={styles.cardTitle}>
                    <RefreshCw size={16} />
                    <span>Smart Substitutions</span>
                  </h3>

                  {activePlan.substitutions && activePlan.substitutions.length > 0 ? (
                    <div className={styles.subsList}>
                      {activePlan.substitutions.map((sub) => {
                        const isSwapped = swappedSubs.includes(sub.id);
                        return (
                          <div key={sub.id} className={styles.subItem}>
                            <div className={styles.subHeader}>
                              <span className={styles.subSwapText}>
                                {sub.original} <ArrowRight size={12} /> {sub.substitute}
                              </span>
                              <span
                                className={`${styles.subDiffBadge} ${
                                  sub.costDifference <= 0 ? styles.diffCheaper : styles.diffPricey
                                }`}
                              >
                                {sub.costDifference <= 0
                                  ? `Saves $${Math.abs(sub.costDifference).toFixed(2)}`
                                  : `+$${sub.costDifference.toFixed(2)}`}
                              </span>
                            </div>

                            <p className={styles.subReason}>{sub.reason}</p>

                            <button
                              onClick={() => handleSwapIngredient(sub.id)}
                              disabled={isSwapped}
                              className={`${styles.swapBtn} ${isSwapped ? styles.swapBtnSwapped : ""}`}
                            >
                              {isSwapped ? "Ingredient Swapped" : "Swap Ingredient"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className={styles.helperText}>No substitutions suggested for this plan.</p>
                  )}
                </div>

              </div>

            </div>
          </>
        ) : (
          /* Welcome Card */
          <div className={styles.welcomeCard}>
            <ChefHat size={64} className={styles.brandIcon} />
            <h1 className={styles.welcomeTitle}>Personal AI Cooking Planner</h1>
            <p className={styles.welcomeText}>
              Welcome! Describe your day, enter your dietary guidelines, and set a food budget. We'll generate a custom cooking plan, shopping checklist, ingredient substitutions, and feasibility analysis.
            </p>

            <div style={{ width: "100%", borderTop: "1px solid #242d2c", paddingHeight: 12 }} />

            <ul className={styles.welcomeBullets}>
              <li className={styles.welcomeBulletItem}>
                <CheckCircle size={16} className={styles.bulletIcon} />
                <span>Custom Breakfast/Lunch/Dinner checklists.</span>
              </li>
              <li className={styles.welcomeBulletItem}>
                <CheckCircle size={16} className={styles.bulletIcon} />
                <span>Unified grocery list with cost estimation.</span>
              </li>
              <li className={styles.welcomeBulletItem}>
                <CheckCircle size={16} className={styles.bulletIcon} />
                <span>Interactive substitutions to dynamically swap ingredients.</span>
              </li>
              <li className={styles.welcomeBulletItem}>
                <CheckCircle size={16} className={styles.bulletIcon} />
                <span>Budget feasibility tracking against target expenditures.</span>
              </li>
            </ul>

            <div
              style={{
                backgroundColor: "rgba(16, 185, 129, 0.05)",
                border: "1px dashed rgba(16, 185, 129, 0.2)",
                padding: 16,
                borderRadius: 8,
                fontSize: "0.85rem",
                color: "#10b981",
                display: "flex",
                alignItems: "center",
                gap: 8
              }}
            >
              <Info size={16} />
              <span>Fill out the form on the left and click **Generate** to begin.</span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
