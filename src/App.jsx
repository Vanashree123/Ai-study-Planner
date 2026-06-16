import { useState } from "react";
import "./App.css";

function App() {
  const [subject, setSubject] = useState("");
  const [hours, setHours] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [plan, setPlan] = useState([]);

  const generatePlan = () => {
    if (
      !subject ||
      !hours ||
      !startDate ||
      !endDate
    ) {
      alert("Please fill all fields");
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    const totalDays =
      Math.ceil(
        (end - start) /
          (1000 * 60 * 60 * 24)
      ) + 1;

    if (totalDays <= 0) {
      alert(
        "End date must be after Start date"
      );
      return;
    }

    const studyPlan = [];

    for (let i = 0; i < totalDays; i++) {
      const currentDate = new Date(start);

      currentDate.setDate(
        start.getDate() + i
      );

      studyPlan.push({
        day: i + 1,
        date:
          currentDate.toLocaleDateString(),
        targetHours: Number(hours),
        completedHours: 0,
      });
    }

    setPlan(studyPlan);
  };

  const updateProgress = (
    index,
    value
  ) => {
    const updatedPlan = [...plan];

    updatedPlan[index].completedHours =
      Number(value);

    setPlan(updatedPlan);
  };

  const totalTargetHours =
    plan.reduce(
      (sum, day) =>
        sum + day.targetHours,
      0
    );

  const totalCompletedHours =
    plan.reduce(
      (sum, day) =>
        sum + day.completedHours,
      0
    );

  const progress =
    totalTargetHours === 0
      ? 0
      : Math.round(
          (totalCompletedHours /
            totalTargetHours) *
            100
        );

  return (
    <div className="container">
      <div className="card">
        <h1> AI Study Planner</h1>

        <input
          type="text"
          placeholder="Enter Subject"
          value={subject}
          onChange={(e) =>
            setSubject(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Study Hours Per Day"
          value={hours}
          onChange={(e) =>
            setHours(e.target.value)
          }
        />

        <label>
          📅 Start Date
        </label>

        <input
          type="date"
          value={startDate}
          onChange={(e) =>
            setStartDate(e.target.value)
          }
        />

        <label>
          📅 End Date
        </label>

        <input
          type="date"
          value={endDate}
          onChange={(e) =>
            setEndDate(e.target.value)
          }
        />

        <button
          onClick={generatePlan}
        >
          Generate Plan
        </button>

        {plan.length > 0 && (
          <>
            <div className="progress-container">
              <h3>
                📊 Overall Progress
              </h3>

              <p>
                Total Study Days:
                {plan.length}
              </p>

              <p>
                {totalCompletedHours} /
                {totalTargetHours} Hours
                Completed
              </p>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${progress}%`,
                  }}
                ></div>
              </div>

              <p>
                {progress}% Completed
              </p>
            </div>

            <div className="plan-box">
              <h2>
                📚 Study Schedule
              </h2>

              {plan.map(
                (day, index) => (
                  <div
                    className="plan-item"
                    key={index}
                  >
                    <h3>
                      Day {day.day}
                    </h3>

                    <p>
                      📅 {day.date}
                    </p>

                    <p>
                      📖 Subject:
                      {subject}
                    </p>

                    <p>
                      🎯 Target:
                      {day.targetHours}
                      hrs
                    </p>

                    <p>
                      ✅ Completed:
                      {
                        day.completedHours
                      }
                      hrs
                    </p>

                    <input
                      type="number"
                      placeholder="Enter completed hours"
                      value={
                        day.completedHours
                      }
                      onChange={(e) =>
                        updateProgress(
                          index,
                          e.target.value
                        )
                      }
                    />
                  </div>
                )
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;