import React, { useState } from "react";
import {
  Leaf,
  LayoutDashboard,
  BrainCircuit,
  HeartHandshake,
  Truck,
  Utensils,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Activity,
} from "lucide-react";

import "leaflet/dist/leaflet.css";
import FoodRescueMap from "./FoodRescueMap";
import Login from "./Login";

const ngos = [
  {
    name: "Anbu Illam Community Kitchen",
    area: "Anna Nagar",
    distance: 2.4,
    need: 60,
    contact: "NGO demo contact",
  },
  {
    name: "Share & Care Foundation",
    area: "Kilpauk",
    distance: 4.1,
    need: 35,
    contact: "NGO demo contact",
  },
  {
    name: "Hope Meals Network",
    area: "Aminjikarai",
    distance: 5.8,
    need: 100,
    contact: "NGO demo contact",
  },
];

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  const [page, setPage] = useState("Dashboard");
  const [prepared, setPrepared] = useState(200);
  const [consumed, setConsumed] = useState(150);
  const [food, setFood] = useState("Cooked meals");
  const [time, setTime] = useState("12:30 PM");
  const [donations, setDonations] = useState([]);
  const [notice, setNotice] = useState("");

  const surplus = Math.max(
    0,
    Number(prepared) - Number(consumed)
  );

  const pct =
    Number(prepared) > 0
      ? Math.round((surplus / Number(prepared)) * 100)
      : 0;

  const matched = ngos
    .filter((n) => n.need > 0)
    .sort((a, b) => a.distance - b.distance)[0];

  function predict() {
    setNotice(
      `Demo estimate: ${surplus} surplus portions (${pct}% of prepared). This prototype uses a transparent baseline calculation, not a trained ML model.`
    );
    setPage("Prediction");
  }

  function approve() {
    if (!surplus) {
      setNotice(
        "No surplus quantity to donate. Update the food figures first."
      );
      return;
    }

    const donation = {
      id: Date.now(),
      food,
      qty: surplus,
      ngo: matched.name,
      status: "Pickup scheduled",
      time,
    };

    setDonations((previous) => [donation, ...previous]);
    setNotice("Donation request saved in this demo session.");
    setPage("Tracking");
  }

  function logout() {
    setLoggedIn(false);
    setUserEmail("");
    setPage("Dashboard");
    setNotice("");
  }

  const nav = [
    ["Dashboard", LayoutDashboard],
    ["Prediction", BrainCircuit],
    ["NGO Matching", HeartHandshake],
    ["Tracking", Truck],
  ];

  // LOGIN SCREEN
  if (!loggedIn) {
    return (
      <Login
        onLogin={(email) => {
          setUserEmail(email);
          setLoggedIn(true);
        }}
      />
    );
  }

  // MAIN APPLICATION
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brandicon">
            <Leaf />
          </span>

          <span>
            FoodLoop <b>AI</b>
            <small>SMART REDISTRIBUTION</small>
          </span>
        </div>

        <div className="navlabel">WORKSPACE</div>

        {nav.map(([name, Icon]) => (
          <button
            key={name}
            className={"nav " + (page === name ? "active" : "")}
            onClick={() => {
              setPage(name);
              setNotice("");
            }}
          >
            <Icon size={18} />
            {name}
          </button>
        ))}

        <div className="sidebottom">
          <div className="miniicon">
            <Activity size={17} />
          </div>

          <b>Prototype mode</b>
          <p>Demo data · Local session</p>
        </div>

        {/* LOGOUT BUTTON */}
        <button
          onClick={logout}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            background: "#ffe8e8",
            color: "#c62828",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🚪 Logout
        </button>
      </aside>

      <main>
        <header>
          <div>
            <div className="crumb">
              FoodLoop AI / <b>{page}</b>
            </div>

            <h1>
              {page === "Dashboard"
                ? "Food waste, meet its solution."
                : page}
            </h1>

            <p className="subtitle">
              Predict surplus. Match local support. Make every meal count.
            </p>
          </div>

          <div className="user">
            <span className="online"></span>
            {userEmail || "Demo Operator"}
            <div className="avatar">FL</div>
          </div>
        </header>

        {notice && (
          <div className="notice">
            {notice}
            <button onClick={() => setNotice("")}>×</button>
          </div>
        )}

        {/* DASHBOARD */}
        {page === "Dashboard" && (
          <>
            <div className="hero">
              <div>
                <span className="eyebrow">
                  AI-ASSISTED FOOD RECOVERY
                </span>

                <h2>
                  Good food deserves
                  <br />
                  a <em>second destination.</em>
                </h2>

                <p>
                  Turn daily kitchen surplus into a smarter,
                  trackable food donation workflow.
                </p>

                <button
                  className="primary"
                  onClick={() => setPage("Prediction")}
                >
                  Start prediction <ArrowRight size={17} />
                </button>
              </div>

              <div className="heroart">
                <div className="plate">🥗</div>

                <div className="floatcard">
                  <span className="green">● LIVE DEMO</span>
                  <b>Food recovery starts here</b>
                  <small>Estimate · Match · Approve</small>
                </div>
              </div>
            </div>

            <div className="stats">
              <div className="stat">
                <span><Utensils /> Meals prepared</span>
                <b>{prepared}</b>
                <small>Sample kitchen input</small>
              </div>

              <div className="stat">
                <span><Leaf /> Potential surplus</span>
                <b>{surplus}</b>
                <small className="green">
                  {pct}% estimated surplus
                </small>
              </div>

              <div className="stat">
                <span><HeartHandshake /> Donations created</span>
                <b>{donations.length}</b>
                <small>In this demo session</small>
              </div>

              <div className="stat">
                <span><Truck /> Pickup status</span>
                <b>{donations.length ? "1" : "—"}</b>
                <small>
                  {donations.length
                    ? "Scheduled"
                    : "Awaiting approval"}
                </small>
              </div>
            </div>

            {/* INTERACTIVE MAP */}
            <div className="panel" style={{ marginBottom: 25 }}>
              <div className="panelhead">
                <div>
                  <h3>Live Food Rescue Network</h3>
                  <p>
                    Explore demo food donors, NGO recipients and rescue routes.
                  </p>
                </div>

                <span className="tag">Interactive Map</span>
              </div>

              <FoodRescueMap />

              <div className="stats">
                <div className="stat">
                  <span>Food Donors</span>
                  <b>01</b>
                </div>

                <div className="stat">
                  <span>NGO Partners</span>
                  <b>02</b>
                </div>

                <div className="stat">
                  <span>Rescue Network</span>
                  <b>Demo</b>
                </div>

                <div className="stat">
                  <span>Meals Available</span>
                  <b>350</b>
                </div>
              </div>
            </div>

            <div className="sectionhead">
              <div>
                <h3>How FoodLoop works</h3>
                <p>A simple, human-approved food recovery flow</p>
              </div>

              <span className="tag">3-step workflow</span>
            </div>

            <div className="steps">
              <div>
                <span className="stepnum">01</span>
                <BrainCircuit />
                <h4>Predict surplus</h4>
                <p>
                  Estimate leftover portions from prepared and
                  consumed meal data.
                </p>
              </div>

              <div>
                <span className="stepnum">02</span>
                <HeartHandshake />
                <h4>Match a recipient</h4>
                <p>
                  Recommend a nearby demo NGO based on distance
                  and capacity.
                </p>
              </div>

              <div>
                <span className="stepnum">03</span>
                <Truck />
                <h4>Approve & track</h4>
                <p>
                  Human approval records a donation and pickup status.
                </p>
              </div>
            </div>
          </>
        )}

        {/* PREDICTION PAGE */}
        {page === "Prediction" && (
          <div className="contentgrid">
            <section className="panel">
              <div className="panelhead">
                <div>
                  <h3>Kitchen surplus estimator</h3>
                  <p>
                    Enter today's kitchen figures to estimate leftover food.
                  </p>
                </div>

                <span className="tag">Demo baseline</span>
              </div>

              <label>Food category</label>

              <select
                value={food}
                onChange={(e) => setFood(e.target.value)}
              >
                <option>Cooked meals</option>
                <option>Rice & curry</option>
                <option>Breakfast items</option>
                <option>Bakery items</option>
                <option>Vegetables</option>
              </select>

              <div className="fields">
                <div>
                  <label>Meals prepared</label>
                  <input
                    type="number"
                    min="0"
                    value={prepared}
                    onChange={(e) => setPrepared(e.target.value)}
                  />
                </div>

                <div>
                  <label>Meals consumed</label>
                  <input
                    type="number"
                    min="0"
                    value={consumed}
                    onChange={(e) => setConsumed(e.target.value)}
                  />
                </div>
              </div>

              <label>Expected ready time</label>

              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
              >
                <option>11:30 AM</option>
                <option>12:30 PM</option>
                <option>1:30 PM</option>
                <option>6:30 PM</option>
              </select>

              <button className="primary wide" onClick={predict}>
                <BrainCircuit size={18} />
                Estimate surplus
              </button>

              <p className="disclaimer">
                Prototype note: current estimate uses prepared − consumed
                as a baseline rule. It is not a trained predictive model
                or a food-safety assessment.
              </p>
            </section>

            <section className="result">
              <span className="eyebrow">ESTIMATED SURPLUS</span>

              <div className="big">
                {surplus}
                <small> portions</small>
              </div>

              <p>
                Potential surplus from {prepared || 0} prepared portions.
              </p>

              <div className="bar">
                <i style={{ width: pct + "%" }} />
              </div>

              <div className="resultrow">
                <span>Estimated surplus share</span>
                <b>{pct}%</b>
              </div>

              <div className="resultrow">
                <span>Food category</span>
                <b>{food}</b>
              </div>

              <div className="resultrow">
                <span>Ready time</span>
                <b>{time}</b>
              </div>

              <button
                className="secondary wide"
                onClick={() => setPage("NGO Matching")}
              >
                Find NGO match <ArrowRight size={17} />
              </button>
            </section>
          </div>
        )}

        {/* NGO MATCHING */}
        {page === "NGO Matching" && (
          <div className="panel">
            <div className="panelhead">
              <div>
                <h3>Suggested NGO recipients</h3>
                <p>
                  Sample directory for prototype demonstration.
                  Confirm partners before real use.
                </p>
              </div>

              <span className="tag">Sample locations</span>
            </div>

            <div className="ngolist">
              {ngos.map((ngo, index) => (
                <div className="ngo" key={ngo.name}>
                  <div className="ngoicon">
                    <HeartHandshake />
                  </div>

                  <div className="ngodetail">
                    <b>{ngo.name}</b>

                    <span>
                      <MapPin size={14} />
                      {ngo.area} · {ngo.distance} km away
                    </span>

                    <small>
                      Demo capacity: {ngo.need} portions
                    </small>
                  </div>

                  <span className={index === 0 ? "recommended" : "tag"}>
                    {index === 0 ? "Closest match" : "Sample NGO"}
                  </span>
                </div>
              ))}
            </div>

            <div className="approvebox">
              <div>
                <b>Donation proposal</b>
                <p>
                  {surplus} portions · {food} · Suggested: {matched.name}
                </p>
                <small>
                  Human review required before donation or pickup.
                </small>
              </div>

              <button className="primary" onClick={approve}>
                <CheckCircle2 size={17} />
                Approve demo donation
              </button>
            </div>
          </div>
        )}

        {/* TRACKING */}
        {page === "Tracking" && (
          <div className="panel">
            <div className="panelhead">
              <div>
                <h3>Donation tracking</h3>
                <p>
                  Prototype status board for approved donation requests.
                </p>
              </div>

              <span className="tag">Local demo state</span>
            </div>

            {donations.length === 0 ? (
              <div className="empty">
                <Truck size={36} />
                <h3>No donation created yet</h3>
                <p>
                  Estimate surplus, review the NGO match and
                  approve a demo donation.
                </p>

                <button
                  className="primary"
                  onClick={() => setPage("Prediction")}
                >
                  Start a donation
                </button>
              </div>
            ) : (
              donations.map((donation) => (
                <div className="track" key={donation.id}>
                  <div className="ngoicon">
                    <CheckCircle2 />
                  </div>

                  <div className="ngodetail">
                    <b>
                      {donation.food} · {donation.qty} portions
                    </b>

                    <span>{donation.ngo}</span>

                    <small>
                      Created {new Date(donation.id).toLocaleTimeString()}
                      {" · "}
                      {donation.time}
                    </small>
                  </div>

                  <span className="recommended">
                    {donation.status}
                  </span>
                </div>
              ))
            )}
          </div>
        )}

        <footer>
          <span>
            <Leaf size={15} /> FoodLoop AI
          </span>

          <span>
            Prototype for hackathon evaluation · Sample data only
          </span>
        </footer>
      </main>
    </div>
  );
}