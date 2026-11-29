
import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [language, setLanguage] = useState("hi-IN");
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState(
    "Namaste! Aapko kis seva ki zaroorat hai?"
  );
  const [activeService, setActiveService] = useState("");
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [error, setError] = useState("");
  const [applicationId, setApplicationId] = useState("");
  const [statusResult, setStatusResult] = useState(null);

  const recognitionRef = useRef(null);

  const languages = {
    "hi-IN": "Hindi",
    "mr-IN": "Marathi",
    "en-IN": "English",
  };

  const messages = {
    "hi-IN": {
      welcome: "नमस्ते! आपको किस सेवा की जरूरत है?",
      schemes: "यहाँ छात्रों, किसानों और वरिष्ठ नागरिकों के लिए कुछ नमूना योजनाएँ हैं।",
      status: "आप अपना नमूना आवेदन स्टेटस यहाँ देख सकते हैं।",
      appointment: "आप यहाँ एक नमूना अपॉइंटमेंट बुक कर सकते हैं।",
      civic: "यहाँ पानी, सफाई और नागरिक सेवाओं की जानकारी उपलब्ध है।",
      unclear: "माफ कीजिए, मैं समझ नहीं पाया। कृपया फिर से बोलें।",
      repeat: "कृपया योजना चुनें और उसकी पात्रता तथा जरूरी दस्तावेज देखें।",
    },
    "mr-IN": {
      welcome: "नमस्कार! तुम्हाला कोणत्या सेवेची गरज आहे?",
      schemes: "विद्यार्थी, शेतकरी आणि ज्येष्ठ नागरिकांसाठी काही नमुना योजना येथे आहेत.",
      status: "तुम्ही तुमच्या नमुना अर्जाची स्थिती येथे तपासू शकता.",
      appointment: "तुम्ही येथे नमुना भेटीची वेळ बुक करू शकता.",
      civic: "पाणी, स्वच्छता आणि नागरी सेवांची माहिती येथे उपलब्ध आहे.",
      unclear: "माफ करा, मला समजले नाही. कृपया पुन्हा बोला.",
      repeat: "कृपया योजना निवडा आणि तिची पात्रता व आवश्यक कागदपत्रे पहा.",
    },
    "en-IN": {
      welcome: "Welcome! What service do you need?",
      schemes: "Here are sample schemes for students, farmers and senior citizens.",
      status: "You can check your sample application status here.",
      appointment: "You can book a sample appointment here.",
      civic: "Explore water, sanitation and other civic services here.",
      unclear: "Sorry, I could not understand. Please speak again.",
      repeat: "Please select a scheme to view its eligibility and required documents.",
    },
  };

  // Clearly simulated records for demonstration
  const schemes = [
    {
      id: 1,
      icon: "🎓",
      name: "Student Support Scholarship",
      audience: "Students",
      description: "A demonstration scholarship for eligible students.",
      eligibility: [
        "Must be a student.",
        "Must meet the sample income criteria.",
        "Must provide valid educational details.",
      ],
      documents: [
        "Aadhaar Card",
        "Student ID Card",
        "Income Certificate",
        "Previous Marksheet",
      ],
    },
    {
      id: 2,
      icon: "🌾",
      name: "Farmer Support Programme",
      audience: "Farmers",
      description: "A demonstration programme for farming assistance.",
      eligibility: [
        "Must be engaged in farming.",
        "Must provide sample land details.",
      ],
      documents: [
        "Aadhaar Card",
        "Land Record",
        "Bank Passbook",
      ],
    },
    {
      id: 3,
      icon: "👴",
      name: "Senior Citizen Assistance",
      audience: "Senior Citizens",
      description: "A demonstration assistance programme for senior citizens.",
      eligibility: [
        "Must meet the sample age requirement.",
        "Must provide identity proof.",
      ],
      documents: [
        "Aadhaar Card",
        "Age Proof",
        "Address Proof",
      ],
    },
  ];

  const speak = (message) => {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = language;
    speech.rate = 0.9;

    window.speechSynthesis.speak(speech);
  };

  const showResponse = (message) => {
    setResponse(message);
    speak(message);
  };

  const processRequest = (text) => {
    const query = text.toLowerCase();

    setTranscript(text);
    setError("");
    setSelectedScheme(null);

    if (
      /scheme|yojana|scholarship|farmer|student|pension|योजना|छात्रवृत्ति|शिष्यवृत्ती|शेतकरी|विद्यार्थी|शेतकऱ्यांसाठी/.test(query)
    ) {
      setActiveService("schemes");
      showResponse(messages[language].schemes);
    } else if (
      /status|application|आवेदन|अर्ज|स्थिति|स्थिती/.test(query)
    ) {
      setActiveService("status");
      showResponse(messages[language].status);
    } else if (
      /appointment|booking|book|अपॉइंटमेंट|बुक|भेटीची वेळ/.test(query)
    ) {
      setActiveService("appointment");
      showResponse(messages[language].appointment);
    } else if (
      /water|sanitation|electricity|पानी|पाणी|बिजली|स्वच्छता/.test(query)
    ) {
      setActiveService("civic");
      showResponse(messages[language].civic);
    } else {
      setActiveService("");
      showResponse(messages[language].unclear);
    }
  };

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Speech recognition is not supported. Please use Google Chrome.");
      return;
    }

    if (!navigator.onLine) {
      setError("Internet connection unavailable. Please reconnect and try again.");
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setListening(true);
      setError("");
    };

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;

      if (!text || !text.trim()) {
        showResponse(messages[language].unclear);
        return;
      }

      processRequest(text);
    };

    recognition.onerror = (event) => {
      const errorMessages = {
        "not-allowed": "Please allow microphone access in your browser.",
        "no-speech": "No speech detected. Please try speaking again.",
        "network": "Network error. Please check your internet connection.",
        "audio-capture": "Microphone not detected. Please check your device.",
      };

      setError(
        errorMessages[event.error] ||
        "Something went wrong. Please try again."
      );

      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    try {
      recognition.start();
    } catch {
      setListening(false);
      setError("Unable to start microphone. Please try again.");
    }
  };

  const handleService = (service) => {
    setActiveService(service);
    setSelectedScheme(null);
    setError("");

    if (service === "schemes") {
      showResponse(messages[language].schemes);
    } else if (service === "status") {
      showResponse(messages[language].status);
    } else if (service === "appointment") {
      showResponse(messages[language].appointment);
    } else {
      showResponse(messages[language].civic);
    }
  };
const handleCheckStatus = () => {
  const id = applicationId.trim().toUpperCase();

  const records = {
    VS2026001: "Under Review",
    VS2026002: "Approved",
    VS2026003: "Pending",
  };

  const messages = {
    "hi-IN": {
      "Under Review": "आपका आवेदन समीक्षा के अधीन है।",
      Approved: "आपका आवेदन स्वीकृत हो गया है।",
      Pending: "आपका आवेदन लंबित है।",
      "Not Found": "यह आवेदन आईडी नहीं मिली। कृपया दोबारा जाँचें।",
    },
    "mr-IN": {
      "Under Review": "तुमचा अर्ज तपासणीखाली आहे.",
      Approved: "तुमचा अर्ज मंजूर झाला आहे.",
      Pending: "तुमचा अर्ज प्रलंबित आहे.",
      "Not Found": "हा अर्ज क्रमांक सापडला नाही. कृपया पुन्हा तपासा.",
    },
    "en-IN": {
      "Under Review": "Your application is currently under review.",
      Approved: "Your application has been approved.",
      Pending: "Your application is pending.",
      "Not Found": "Application ID not found. Please check and try again.",
    },
  };

  const status = records[id] || "Not Found";
  const message = messages[language][status];

  setStatusResult({ status, message });
  showResponse(message);
};
  const services = [
    {
      icon: "🏛️",
      title: "Government Schemes",
      desc: "Discover government benefits and schemes.",
      action: "Explore Schemes",
      id: "schemes",
    },
    {
      icon: "📄",
      title: "Application Status",
      desc: "Check your sample application status.",
      action: "Check Status",
      id: "status",
    },
    {
      icon: "📅",
      title: "Book Appointment",
      desc: "Book a sample service appointment.",
      action: "Book Now",
      id: "appointment",
    },
    {
      icon: "🏘️",
      title: "Civic Services",
      desc: "Get help with everyday civic services.",
      action: "Explore Services",
      id: "civic",
    },
  ];

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">🎙️ VoiceSeva</div>
        <div className="team">By Team Voice Vibe</div>

        <select
          value={language}
          onChange={(e) => {
            setLanguage(e.target.value);
            setResponse(messages[e.target.value].welcome);
          }}
          aria-label="Choose language"
        >
          {Object.entries(languages).map(([code, name]) => (
            <option key={code} value={code}>
              {name}
            </option>
          ))}
        </select>
      </header>

      <main>
        <section className="hero">
          <span className="tag">VOICE-FIRST INDIA 🇮🇳</span>

          <h1>
            Your Voice,
            <br />
            <span>Your Access.</span>
          </h1>

          <p>
            Access essential government and civic services
            simply by speaking in your language.
          </p>

          <div className="mic-section">
            <button
              className={`mic-button ${listening ? "active" : ""}`}
              onClick={startListening}
              disabled={listening}
              aria-label="Start voice recognition"
            >
              {listening ? "🔴" : "🎙️"}
            </button>

            <h3>{listening ? "Listening..." : "Speak Now"}</h3>

            <p>Tap the microphone and tell us what you need.</p>
            <div className="language-note">
              Hindi • Marathi • English
            </div>
          </div>
        </section>

        {error && (
          <div className="conversation" role="alert">
            ⚠️ {error}
          </div>
        )}

        {(transcript || activeService) && (
          <section className="conversation" aria-live="polite">
            {transcript && (
              <>
                <h3>You said:</h3>
                <p>{transcript}</p>
              </>
            )}

            <h3>VoiceSeva says:</h3>
            <p>{response}</p>

            <button onClick={() => speak(response)}>
              🔊 Repeat Instructions
            </button>
          </section>
        )}

        <section className="services">
          <div className="section-heading">
            <span className="tag">OUR SERVICES</span>
            <h2>How can we help you?</h2>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <div className="service-card" key={service.id}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>

                <button
                  onClick={() => handleService(service.id)}
                >
                  {service.action} →
                </button>
              </div>
            ))}
          </div>
        </section>

        {activeService === "schemes" && (
          <section className="conversation">
            <h2>Explore Sample Government Schemes</h2>

            <p>
              These are fictional demonstration records, not
              official government schemes.
            </p>

            <div className="service-grid">
              {schemes.map((scheme) => (
                <div className="service-card" key={scheme.id}>
                  <div className="service-icon">{scheme.icon}</div>
                  <h3>{scheme.name}</h3>
                  <p>{scheme.description}</p>

                  <button
                    onClick={() => {
                      setSelectedScheme(scheme);
                      const message =
                        `${scheme.name}. ${scheme.description} ` +
                        "Please check the eligibility and documents displayed below.";
                      showResponse(message);
                    }}
                  >
                    View Details →
                  </button>
                </div>
              ))}
            </div>

            {selectedScheme && (
              <div className="conversation">
                <h2>{selectedScheme.name}</h2>

                <h3>Eligibility Criteria</h3>
                <ul>
                  {selectedScheme.eligibility.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <h3>Required Documents</h3>
                <ul>
                  {selectedScheme.documents.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <button
                  onClick={() =>
                    speak(
                      `${selectedScheme.name}. Eligibility: ` +
                      selectedScheme.eligibility.join(". ") +
                      ". Required documents: " +
                      selectedScheme.documents.join(", ")
                    )
                  }
                >
                  🔊 Listen to Details
                </button>

                <button
                  onClick={() => setSelectedScheme(null)}
                >
                  Back to Schemes
                </button>
              </div>
            )}
          </section>
        )}

      
{activeService === "status" && (
  <section className="conversation">
    <h2>📄 Check Application Status</h2>

    <p>
      Enter your sample application ID to check its current status.
    </p>

    <input
      className="status-input"
      type="text"
      placeholder="Example: VS2026001"
      value={applicationId}
      onChange={(e) => {
        setApplicationId(e.target.value);
        setStatusResult(null);
      }}
    />

    <button onClick={handleCheckStatus}>
      Check Status →
    </button>

    {statusResult && (
      <div className="status-result">
        <h3>Application Status: {statusResult.status}</h3>
        <p>{statusResult.message}</p>

        <button onClick={() => speak(statusResult.message)}>
          🔊 Listen to Status
        </button>
      </div>
    )}

    <p className="demo-note">
      Demo application records only. Not connected to government databases.
    </p>
  </section>
)}

        {activeService === "appointment" && (
          <section className="conversation">
            <h2>Sample Appointment</h2>
            <p>Choose an appointment service:</p>
            <p>Demo service: Citizen Assistance</p>
            <p>Booking functionality will be added in our next step.</p>
          </section>
        )}

        {activeService === "civic" && (
          <section className="conversation">
            <h2>Civic Services</h2>
            <ul>
              <li>Water supply assistance</li>
              <li>Sanitation complaints</li>
              <li>Electricity service information</li>
              <li>Certificate assistance</li>
            </ul>
            <p>Sample civic service information.</p>
          </section>
        )}

        <section className="assistant">
          <h2>Need a little help?</h2>
          <p>
            VoiceSeva is here to guide you, one conversation at a time.
          </p>
          <button onClick={() => speak(response)}>
            🔊 Listen to Instructions
          </button>
        </section>
      </main>

      <footer>
        <h3>VoiceSeva ❤️</h3>
        <p>Your Voice, Your Access.</p>
        <small>
          Made with ❤️ by Team Voice Vibe | Build for Bharat
        </small>
      </footer>
    </div>
  );
}

export default App;
