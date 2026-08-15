import { NextRequest, NextResponse } from "next/server";

// Rate limiting in-memory store (IP -> array of request timestamps)
const rateLimitMap = new Map<string, number[]>();

// Clean up entries older than 10 minutes every 5 minutes
setInterval(() => {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  for (const [ip, timestamps] of rateLimitMap.entries()) {
    const valid = timestamps.filter((t) => now - t < windowMs);
    if (valid.length === 0) {
      rateLimitMap.delete(ip);
    } else {
      rateLimitMap.set(ip, valid);
    }
  }
}, 5 * 60 * 1000);

export interface QuizPayload {
  goal: "Lose Fat" | "Build Muscle" | "General Fitness" | "Strength";
  experience: "Beginner" | "Intermediate" | "Expert";
  daysPerWeek: "2-3" | "4-5" | "6+";
  muscleFocus: "Full Body" | "Upper Body" | "Lower Body" | "Push-Pull-Legs";
  equipment: "Full Gym" | "Home/Minimal Equipment" | "Bodyweight Only";
  dietPreference: "Vegetarian" | "Non-Vegetarian" | "Eggetarian" | "Vegan";
  age: number;
  height: number; // in cm
  weight: number; // in kg
  sex: "Male" | "Female";
}

export interface ExerciseItem {
  name: string;
  muscle: string;
  equipment: string;
  difficulty: string;
  instructions: string;
  sets: string;
  reps: string;
}

export interface FoodItem {
  name: string;
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  servingSize: string;
}

// Fallback Exercise Catalog
const FALLBACK_EXERCISES: Record<string, ExerciseItem[]> = {
  "Upper Body": [
    {
      name: "Barbell Bench Press",
      muscle: "Chest",
      equipment: "Barbell",
      difficulty: "Intermediate",
      instructions: "Lie back on a flat bench. Grip the bar slightly wider than shoulder-width, lower it under control to mid-chest, and drive up forcefully keeping shoulder blades retracted.",
      sets: "4 sets",
      reps: "6-8 reps",
    },
    {
      name: "Pendlay Barbell Row",
      muscle: "Lats & Middle Back",
      equipment: "Barbell",
      difficulty: "Intermediate",
      instructions: "Hinge at the hips until your torso is parallel to the floor. Pull the barbell explosively to your sternum, reset on the floor between reps.",
      sets: "4 sets",
      reps: "8 reps",
    },
    {
      name: "Overhead Barbell Military Press",
      muscle: "Shoulders",
      equipment: "Barbell",
      difficulty: "Intermediate",
      instructions: "Stand tall with glutes and core braced. Press the barbell strictly overhead until elbows are fully locked, head through the window at top.",
      sets: "3 sets",
      reps: "8-10 reps",
    },
    {
      name: "Incline Dumbbell Chest Press",
      muscle: "Upper Chest",
      equipment: "Dumbbells",
      difficulty: "Beginner",
      instructions: "Set bench to a 30-degree incline. Press dumbbells up and inward in a slight arc without clanging them at the top.",
      sets: "3 sets",
      reps: "10-12 reps",
    },
    {
      name: "Weighted Dips / Push-ups",
      muscle: "Triceps & Chest",
      equipment: "Bodyweight",
      difficulty: "Intermediate",
      instructions: "Lower until shoulders are below elbows, keep a slight forward torso lean to engage the pecs, then press lockout.",
      sets: "3 sets",
      reps: "10-12 reps",
    },
    {
      name: "Standing Barbell Bicep Curl",
      muscle: "Biceps",
      equipment: "Barbell",
      difficulty: "Beginner",
      instructions: "Keep elbows pinned to your ribs, curl the bar up squeezing the biceps at peak contraction, and lower slowly over 3 seconds.",
      sets: "3 sets",
      reps: "10-12 reps",
    },
  ],
  "Lower Body": [
    {
      name: "Barbell Back Squat",
      muscle: "Quadriceps & Glutes",
      equipment: "Barbell",
      difficulty: "Intermediate",
      instructions: "Set the bar firmly across your upper traps. Break at hips and knees simultaneously, descend below parallel, and drive up through midfoot.",
      sets: "4 sets",
      reps: "6-8 reps",
    },
    {
      name: "Romanian Deadlift (RDL)",
      muscle: "Hamstrings & Glutes",
      equipment: "Barbell",
      difficulty: "Intermediate",
      instructions: "Maintain a soft knee bend and push hips back until you feel a deep hamstring stretch, keeping the bar glued to your shins.",
      sets: "4 sets",
      reps: "8-10 reps",
    },
    {
      name: "Bulgarian Split Squat",
      muscle: "Quads & Glute Medius",
      equipment: "Dumbbells",
      difficulty: "Intermediate",
      instructions: "Place rear foot on a bench. Lower your rear knee straight down until your front thigh is parallel to the ground, keeping chest proud.",
      sets: "3 sets",
      reps: "10 reps / leg",
    },
    {
      name: "Standing Barbell Calf Raise",
      muscle: "Calves",
      equipment: "Barbell",
      difficulty: "Beginner",
      instructions: "Elevate balls of feet on a block. Lower into a deep heel stretch, then drive onto toes with a 2-second isometric pause at top.",
      sets: "4 sets",
      reps: "15 reps",
    },
    {
      name: "Hanging Leg Raises",
      muscle: "Abdominals & Core",
      equipment: "Pull-up Bar",
      difficulty: "Intermediate",
      instructions: "Hang from a pull-up bar without swinging. Raise your legs until toes reach bar level, controlling the descent.",
      sets: "3 sets",
      reps: "12-15 reps",
    },
  ],
  "Push-Pull-Legs": [
    {
      name: "Flat Barbell Bench Press",
      muscle: "Chest & Triceps",
      equipment: "Barbell",
      difficulty: "Intermediate",
      instructions: "Retract scapulae and arch upper back. Lower bar to chest with controlled cadence, drive straight up.",
      sets: "4 sets",
      reps: "6-8 reps",
    },
    {
      name: "Conventional Barbell Deadlift",
      muscle: "Posterior Chain & Back",
      equipment: "Barbell",
      difficulty: "Expert",
      instructions: "Pull slack out of the bar, brace core against belt, push floor away through midfoot, and stand tall.",
      sets: "4 sets",
      reps: "5 reps",
    },
    {
      name: "Front Squat",
      muscle: "Quadriceps & Core",
      equipment: "Barbell",
      difficulty: "Intermediate",
      instructions: "Rack bar in clean position on front deltoids. Keep elbows high and torso upright throughout the deep squat.",
      sets: "4 sets",
      reps: "6-8 reps",
    },
    {
      name: "Neutral Grip Pull-ups",
      muscle: "Lats & Biceps",
      equipment: "Bodyweight",
      difficulty: "Intermediate",
      instructions: "Start from a dead hang. Drive elbows down and back to pull chest to handles, squeezing lats at the apex.",
      sets: "3 sets",
      reps: "8-10 reps",
    },
    {
      name: "Dumbbell Lateral Raise",
      muscle: "Side Deltoids",
      equipment: "Dumbbells",
      difficulty: "Beginner",
      instructions: "Raise dumbbells slightly forward in the scapular plane with thumbs slightly down, pausing at shoulder height.",
      sets: "3 sets",
      reps: "12-15 reps",
    },
  ],
  "Full Body": [
    {
      name: "Barbell Back Squat",
      muscle: "Quadriceps & Glutes",
      equipment: "Barbell",
      difficulty: "Intermediate",
      instructions: "Descend below parallel with braced core, then drive aggressively through the floor.",
      sets: "4 sets",
      reps: "6-8 reps",
    },
    {
      name: "Overhead Barbell Press",
      muscle: "Shoulders & Core",
      equipment: "Barbell",
      difficulty: "Intermediate",
      instructions: "Strict press overhead with locked glutes. Lockout arms directly in line with your spine.",
      sets: "3 sets",
      reps: "8 reps",
    },
    {
      name: "Barbell Bent-Over Row",
      muscle: "Middle Back & Lats",
      equipment: "Barbell",
      difficulty: "Intermediate",
      instructions: "Hinge at 45 degrees, pull barbell to lower ribcage, driving elbows toward ceiling.",
      sets: "4 sets",
      reps: "8-10 reps",
    },
    {
      name: "Barbell Romanian Deadlift",
      muscle: "Hamstrings & Glutes",
      equipment: "Barbell",
      difficulty: "Intermediate",
      instructions: "Send hips backward until hamstrings load, keep spine neutral and drive hips forward.",
      sets: "3 sets",
      reps: "10 reps",
    },
    {
      name: "Dips / Push-ups",
      muscle: "Chest & Triceps",
      equipment: "Bodyweight",
      difficulty: "Beginner",
      instructions: "Descend until elbows reach 90 degrees, press up to complete lockout.",
      sets: "3 sets",
      reps: "12 reps",
    },
  ],
};

// Fallback Food Catalog
const FALLBACK_FOODS: Record<string, FoodItem[]> = {
  Vegetarian: [
    {
      name: "Low-Fat Malai Paneer",
      calories: 265,
      proteinGrams: 20,
      carbsGrams: 4,
      fatGrams: 18,
      servingSize: "100g",
    },
    {
      name: "Sprouted Moong & Chickpea Bowl",
      calories: 220,
      proteinGrams: 14,
      carbsGrams: 36,
      fatGrams: 2.5,
      servingSize: "150g cooked",
    },
    {
      name: "Greek Yogurt / Hung Curd",
      calories: 130,
      proteinGrams: 17,
      carbsGrams: 6,
      fatGrams: 4,
      servingSize: "170g",
    },
  ],
  "Non-Vegetarian": [
    {
      name: "Grilled Herb Chicken Breast",
      calories: 165,
      proteinGrams: 31,
      carbsGrams: 0,
      fatGrams: 3.6,
      servingSize: "100g",
    },
    {
      name: "Pan-Seared Salmon Fillet",
      calories: 208,
      proteinGrams: 22,
      carbsGrams: 0,
      fatGrams: 13,
      servingSize: "100g",
    },
    {
      name: "Whole Boiled Eggs (2)",
      calories: 144,
      proteinGrams: 12.6,
      carbsGrams: 0.8,
      fatGrams: 9.9,
      servingSize: "2 Large Eggs",
    },
  ],
  Eggetarian: [
    {
      name: "Egg White Scramble + 1 Whole Egg",
      calories: 170,
      proteinGrams: 24,
      carbsGrams: 2,
      fatGrams: 6,
      servingSize: "3 Whites + 1 Whole",
    },
    {
      name: "Paneer Bhurji with Bell Peppers",
      calories: 240,
      proteinGrams: 18,
      carbsGrams: 8,
      fatGrams: 15,
      servingSize: "120g",
    },
    {
      name: "Rolled Oats with Whey / Milk",
      calories: 290,
      proteinGrams: 22,
      carbsGrams: 42,
      fatGrams: 4,
      servingSize: "60g oats + scoop",
    },
  ],
  Vegan: [
    {
      name: "Organic Firm Tofu Stir-Fry",
      calories: 144,
      proteinGrams: 17,
      carbsGrams: 3,
      fatGrams: 8,
      servingSize: "120g",
    },
    {
      name: "Yellow Lentil (Dal) with Quinoa",
      calories: 280,
      proteinGrams: 16,
      carbsGrams: 48,
      fatGrams: 3,
      servingSize: "1 Bowl (200g)",
    },
    {
      name: "Steamed Edamame Pods",
      calories: 122,
      proteinGrams: 11,
      carbsGrams: 9,
      fatGrams: 5,
      servingSize: "100g",
    },
  ],
};

function trimInstructions(text: string): string {
  if (!text) return "Perform with controlled cadence and strict posture.";
  // Extract first 2 sentences
  const sentences = text.match(/[^.!?]+[.!?]+/g);
  if (sentences && sentences.length > 0) {
    return sentences.slice(0, 2).join(" ").trim();
  }
  return text.slice(0, 160) + "...";
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "127.0.0.1";
  const now = Date.now();

  // 1. Rate Limiting Check (Max 6 requests per 2 minutes)
  const userTimestamps = rateLimitMap.get(ip) || [];
  const recentRequests = userTimestamps.filter((t) => now - t < 2 * 60 * 1000);

  if (recentRequests.length >= 6) {
    console.warn(`[RATE_LIMIT] Throttled request from ${ip}`);
    return NextResponse.json(
      {
        error: "Rate limit exceeded. Please wait a moment before generating another plan.",
      },
      { status: 429 }
    );
  }

  recentRequests.push(now);
  rateLimitMap.set(ip, recentRequests);

  try {
    const body: QuizPayload = await req.json();

    const {
      goal,
      experience,
      daysPerWeek,
      muscleFocus,
      equipment,
      dietPreference,
      age,
      height,
      weight,
      sex,
    } = body;

    // Server-Side Log
    console.log(
      `[PLAN_GEN] ${new Date().toISOString()} | IP: ${ip} | Goal: ${goal} | Exp: ${experience} | Focus: ${muscleFocus} | Age: ${age} | W: ${weight}kg | H: ${height}cm`
    );

    // 2. Mifflin-St Jeor BMR & TDEE Calculations
    const validWeight = Number(weight) || 75;
    const validHeight = Number(height) || 175;
    const validAge = Number(age) || 28;

    // BMR formula
    let bmr = 10 * validWeight + 6.25 * validHeight - 5 * validAge;
    if (sex === "Male") {
      bmr += 5;
    } else {
      bmr -= 161;
    }

    // Activity multiplier based on days per week
    let activityMultiplier = 1.375;
    if (daysPerWeek === "4-5") activityMultiplier = 1.55;
    if (daysPerWeek === "6+") activityMultiplier = 1.725;

    const tdee = Math.round(bmr * activityMultiplier);

    // Target calories based on primary goal
    let targetCalories = tdee;
    let goalLabel = "Maintenance & Functional Conditioning";

    if (goal === "Lose Fat") {
      targetCalories = Math.max(1300, tdee - 500);
      goalLabel = "Caloric Deficit (~500 kcal reduction for steady fat oxidation)";
    } else if (goal === "Build Muscle") {
      targetCalories = tdee + 350;
      goalLabel = "Lean Surplus (+350 kcal for hypertrophy & recovery)";
    } else if (goal === "Strength") {
      targetCalories = tdee + 200;
      goalLabel = "Performance Fueling (+200 kcal for nervous system output)";
    }

    // Target Macros
    // Protein: ~2.0g per kg of weight
    const proteinGrams = Math.round(validWeight * 2.0);
    const proteinCalories = proteinGrams * 4;

    // Fats: ~25% of target calories
    const fatCalories = Math.round(targetCalories * 0.25);
    const fatGrams = Math.round(fatCalories / 9);

    // Carbs: Remainder of calories
    const carbCalories = Math.max(0, targetCalories - proteinCalories - fatCalories);
    const carbGrams = Math.round(carbCalories / 4);

    // 3. API Ninjas Exercises Query
    const apiKey = process.env.API_NINJAS_KEY?.trim();
    let exercises: ExerciseItem[] = [];

    if (apiKey && apiKey !== "your_api_ninjas_key_here") {
      try {
        // Map muscleFocus to query params
        const muscleMap: Record<string, string[]> = {
          "Upper Body": ["chest", "lats", "biceps", "triceps"],
          "Lower Body": ["quadriceps", "hamstrings", "glutes", "calves"],
          "Push-Pull-Legs": ["chest", "lats", "quadriceps", "shoulders"],
          "Full Body": ["chest", "middle_back", "quadriceps", "shoulders"],
        };

        const targetMuscles = muscleMap[muscleFocus] || ["chest", "lats", "quadriceps"];
        const difficultyParam = experience.toLowerCase();
        const typeParam = goal === "Lose Fat" ? "strength" : "strength";

        const fetchedList: ExerciseItem[] = [];

        // Query each muscle group in parallel (with timeout)
        const exercisePromises = targetMuscles.map(async (m) => {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 4000);

          try {
            const url = `https://api.api-ninjas.com/v1/exercises?muscle=${encodeURIComponent(
              m
            )}&difficulty=${difficultyParam}&type=${typeParam}`;

            const res = await fetch(url, {
              headers: { "X-Api-Key": apiKey },
              signal: controller.signal,
              cache: "no-store",
            });
            clearTimeout(timeoutId);

            if (res.ok) {
              const data = await res.json();
              if (Array.isArray(data) && data.length > 0) {
                return data.slice(0, 2).map((item: Record<string, string>) => ({
                  name: item.name,
                  muscle: item.muscle
                    ? item.muscle.charAt(0).toUpperCase() + item.muscle.slice(1)
                    : m,
                  equipment: item.equipment || "Barbell / Dumbbell",
                  difficulty:
                    item.difficulty?.charAt(0).toUpperCase() + item.difficulty?.slice(1) ||
                    experience,
                  instructions: trimInstructions(item.instructions),
                  sets: experience === "Beginner" ? "3 sets" : "4 sets",
                  reps: goal === "Strength" ? "5-6 reps" : "8-12 reps",
                }));
              }
            }
          } catch (err) {
            console.warn(`[API_NINJAS_EXERCISE] Error fetching ${m}:`, err);
          }
          return [];
        });

        const results = await Promise.all(exercisePromises);
        results.forEach((group) => fetchedList.push(...group));

        if (fetchedList.length >= 3) {
          exercises = fetchedList.slice(0, 5);
        }
      } catch (e) {
        console.warn("[API_NINJAS] Falling back to curated catalog:", e);
      }
    }

    // If API returned fewer than 3 or API key wasn't set, use curated fallback exercises
    if (exercises.length < 3) {
      const fallbackList =
        FALLBACK_EXERCISES[muscleFocus] || FALLBACK_EXERCISES["Full Body"];
      exercises = fallbackList.slice(0, 5);
    }

    // 4. API Ninjas Nutrition Query
    let sampleFoods: FoodItem[] = [];

    if (apiKey && apiKey !== "your_api_ninjas_key_here") {
      try {
        const dietQueryMap: Record<string, string> = {
          Vegetarian: "paneer",
          "Non-Vegetarian": "chicken breast",
          Eggetarian: "eggs",
          Vegan: "tofu",
        };

        const queryWord = dietQueryMap[dietPreference] || "paneer";
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);

        const nutRes = await fetch(
          `https://api.api-ninjas.com/v1/nutrition?query=${encodeURIComponent(queryWord)}`,
          {
            headers: { "X-Api-Key": apiKey },
            signal: controller.signal,
            cache: "no-store",
          }
        );
        clearTimeout(timeoutId);

        if (nutRes.ok) {
          const nutData = await nutRes.json();
          if (Array.isArray(nutData) && nutData.length > 0) {
            sampleFoods = nutData.slice(0, 2).map((food: {
              name?: string;
              calories?: number;
              protein_g?: number;
              carbohydrates_total_g?: number;
              fat_total_g?: number;
              serving_size_g?: number;
            }) => ({
              name: (food.name ?? "").charAt(0).toUpperCase() + (food.name ?? "").slice(1),
              calories: Math.round(food.calories ?? 200),
              proteinGrams: Math.round(food.protein_g ?? 20),
              carbsGrams: Math.round(food.carbohydrates_total_g ?? 5),
              fatGrams: Math.round(food.fat_total_g ?? 10),
              servingSize: `${Math.round(food.serving_size_g ?? 100)}g`,
            }));
          }
        }
      } catch (nutErr) {
        console.warn("[API_NINJAS_NUTRITION] Falling back to curated foods:", nutErr);
      }
    }

    if (sampleFoods.length === 0) {
      sampleFoods = FALLBACK_FOODS[dietPreference] || FALLBACK_FOODS.Vegetarian;
    }

    // 5. Return Complete Teaser Blueprint
    return NextResponse.json({
      success: true,
      data: {
        userSummary: {
          goal,
          experience,
          daysPerWeek,
          muscleFocus,
          equipment,
          dietPreference,
        },
        nutritionTarget: {
          bmr: Math.round(bmr),
          tdee,
          targetCalories,
          goalLabel,
          proteinGrams,
          carbGrams,
          fatGrams,
        },
        day1Workout: exercises,
        sampleFoods,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error: unknown) {
    console.error("[PLAN_GEN_ERROR]", error);
    return NextResponse.json(
      { error: "Failed to generate plan preview. Please check inputs and try again." },
      { status: 500 }
    );
  }
}
