import base64
from pathlib import Path
from urllib.parse import quote

import streamlit as st

st.set_page_config(
    page_title="Harshad Kakde | Developer Portfolio",
    page_icon=":material/sports_esports:",
    layout="wide",
    initial_sidebar_state="collapsed",
)

PROFILE = {
    "name": "HARSHAD KAKDE",
    "role": "DEVELOPER | AIML STUDENT",
    "headline": "B.Tech AIML Student & Aspiring AI / Web Developer",
    "location": "Bhopal, Madhya Pradesh",
    "email": "harshadkakde66@gmail.com",
    "github_url": "https://github.com/harshadkakde",
    "github_handle": "harshadkakde",
    "linkedin_url": "https://www.linkedin.com/in/harshad-kakde-446b0b380",
    "photo_path": Path("public/images/harshad-passport.jpg"),
    "audio_path": Path("public/sounds/bg-theme.aac"),
    "objective": (
        "B.Tech first-year engineering student seeking opportunities to gain hands-on "
        "experience, strengthen technical skills, and contribute effectively to academic "
        "or entry-level technical projects."
    ),
    "territory": "GROVE STREET // BHOPAL SECTOR",
    "current_year": "1st Year B.Tech (AIML)",
    "expected_graduation": "2029",
}

MENU_OPTIONS = [
    "START GAME",
    "PLAYER PROFILE",
    "SKILL STATS",
    "MISSIONS",
    "EDUCATION",
    "ACHIEVEMENTS",
    "CONTACT",
]

SKILL_GROUPS = {
    "Programming Languages": [
        ("Python", 84, "CS50P Certified"),
        ("C", 78, "Systems & Logic"),
        ("C++", 76, "OOP & Problem Solving"),
    ],
    "Tools & AI Software": [
        ("Claude", 86, "AI Workflow"),
        ("MS Office", 82, "Docs & Presentations"),
    ],
    "Areas of Interest": [
        ("Artificial Intelligence (AI)", 88, "B.Tech AIML"),
        ("Web Development", 80, "Frontend & Apps"),
        ("Cloud Computing", 72, "Infrastructure"),
    ],
    "Core Strengths": [
        ("Problem-Solving", 88, "Analytical"),
        ("Communication", 85, "Presentations"),
        ("Teamwork", 86, "Collaborative"),
        ("Adaptability", 87, "Fast Learner"),
        ("Time Management", 84, "Execution"),
    ],
}

EDUCATION_ITEMS = [
    {
        "status": "CURRENT // 1ST YEAR",
        "period": "2025 – 2029 (Expected)",
        "degree": "Bachelor of Technology (B.Tech) — AIML",
        "institution": "Bansal Institute Of Science & Technology, Bhopal",
        "board": "RGPV University",
        "detail": "Specialization in Artificial Intelligence & Machine Learning",
        "location": "Bhopal, Madhya Pradesh",
    },
    {
        "status": "COMPLETED",
        "period": "Completed 2025",
        "degree": "Class 12 (Higher Secondary)",
        "institution": "Queen Mary Higher Secondary School",
        "board": "MP Board",
        "detail": "Percentage: 73.00%",
        "location": "Madhya Pradesh",
    },
    {
        "status": "COMPLETED",
        "period": "Completed 2023",
        "degree": "Class 10 (Secondary)",
        "institution": "Bhansali Vidhya Mandir Public School",
        "board": "CBSE",
        "detail": "Percentage: 81.00%",
        "location": "India",
    },
]

CERTIFICATIONS = [
    ("CS50 Introduction to Python", "Harvard University", "Technical", "HARVARD CS50P"),
    ("Decision Making", "Saylor Academy", "Professional", "SAYLOR ACADEMY"),
    ("Preparing & Delivering Presentations", "Saylor Academy", "Professional", "SAYLOR ACADEMY"),
    ("Interviewing Skills", "Saylor Academy", "Professional", "SAYLOR ACADEMY"),
    ("Resume Writing", "Saylor Academy", "Professional", "SAYLOR ACADEMY"),
]


@st.cache_data(show_spinner=False)
def load_audio_data_uri(audio_path_str: str) -> str:
    path = Path(audio_path_str)
    if not path.exists():
        return ""
    encoded = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:audio/aac;base64,{encoded}"


def render_background_audio(enabled: bool) -> None:
    audio_uri = load_audio_data_uri(str(PROFILE["audio_path"]))
    if not audio_uri:
        return

    enabled_js = "true" if enabled else "false"
    st.html(
        f"""
        <audio id="gta-bg-audio" preload="auto" style="display:none;">
          <source src="{audio_uri}" type="audio/aac" />
        </audio>
        <script>
        (function() {{
          const audio = document.getElementById("gta-bg-audio");
          if (!audio) return;
          const START = 15;
          const END = 45;
          const shouldPlay = {enabled_js};
          audio.volume = 0.4;

          function clampWindow() {{
            if (audio.currentTime < START || audio.currentTime >= END) {{
              audio.currentTime = START;
            }}
          }}

          audio.addEventListener("loadedmetadata", () => {{
            if (audio.duration > START) audio.currentTime = START;
          }});

          audio.addEventListener("timeupdate", () => {{
            if (audio.currentTime >= END) {{
              audio.currentTime = START;
              if (shouldPlay && audio.paused) audio.play().catch(() => {{}});
            }}
          }});

          audio.addEventListener("ended", () => {{
            audio.currentTime = START;
            if (shouldPlay) audio.play().catch(() => {{}});
          }});

          function tryPlay() {{
            if (!shouldPlay) {{
              audio.pause();
              return;
            }}
            clampWindow();
            audio.play().catch(() => {{}});
          }}

          if (shouldPlay) {{
            tryPlay();
            const unlock = () => {{
              tryPlay();
              window.removeEventListener("click", unlock);
              window.removeEventListener("touchend", unlock);
              window.removeEventListener("keydown", unlock);
            }};
            window.addEventListener("click", unlock, {{ passive: true }});
            window.addEventListener("touchend", unlock, {{ passive: true }});
            window.addEventListener("keydown", unlock, {{ passive: true }});
          }} else {{
            audio.pause();
          }}

          window.addEventListener("beforeunload", () => audio.pause());
        }})();
        </script>
        """,
        unsafe_allow_javascript=True,
    )


if "active_section" not in st.session_state:
    st.session_state.active_section = "START GAME"
if "audio_enabled" not in st.session_state:
    st.session_state.audio_enabled = True

render_background_audio(st.session_state.audio_enabled)

# Top HUD Header & Inline Navigation (no sidebar menu)
hud_left, hud_mid, hud_right = st.columns([2.2, 1.3, 1.1], vertical_alignment="center")
with hud_left:
    st.badge(PROFILE["territory"], color="green", icon=":material/location_on:")
    st.markdown(f"### {PROFILE['name']} · `{PROFILE['role']}`")
with hud_mid:
    st.session_state.audio_enabled = st.toggle(
        "Audio (0:15–0:45 Loop)",
        value=st.session_state.audio_enabled,
        key="audio_toggle",
    )
with hud_right:
    st.markdown(
        f"**[GitHub]({PROFILE['github_url']})** · **[LinkedIn]({PROFILE['linkedin_url']})**"
    )

nav_choice = st.segmented_control(
    "Navigation",
    MENU_OPTIONS,
    default=st.session_state.active_section,
    selection_mode="single",
    label_visibility="collapsed",
    width="stretch",
    key="top_nav",
)
if nav_choice and nav_choice != st.session_state.active_section:
    st.session_state.active_section = nav_choice
    st.rerun()

st.divider()

section = st.session_state.active_section

# 1. START GAME (Landing / Split Menu Overview)
if section == "START GAME":
    left_col, right_col = st.columns([1.2, 1], gap="large")
    with left_col:
        with st.container(border=True):
            st.badge("MISSION BRIEFING // START GAME", color="orange")
            st.header("Welcome to Grove Street")
            st.subheader(f"{PROFILE['name']} — {PROFILE['headline']}")
            st.write(PROFILE["objective"])

            btn_col1, btn_col2, btn_col3 = st.columns(3)
            with btn_col1:
                if st.button("Launch Missions", type="primary", width="stretch", icon=":material/target:"):
                    st.session_state.active_section = "MISSIONS"
                    st.rerun()
            with btn_col2:
                if st.button("Player Profile", width="stretch", icon=":material/person:"):
                    st.session_state.active_section = "PLAYER PROFILE"
                    st.rerun()
            with btn_col3:
                if st.button("Establish Comms", width="stretch", icon=":material/mail:"):
                    st.session_state.active_section = "CONTACT"
                    st.rerun()

        c1, c2 = st.columns(2)
        with c1:
            with st.container(border=True):
                st.caption("LANGUAGES")
                st.subheader("C · C++ · Python")
                st.write("Core programming & Harvard CS50P foundation.")
        with c2:
            with st.container(border=True):
                st.caption("ACTIVE MISSION")
                st.subheader("Grievance IQ")
                st.write("AI root-cause intelligence & repeat complaint prevention.")

    with right_col:
        with st.container(border=True):
            st.badge("PLAYER DOSSIER // VERIFIED", color="green", icon=":material/verified:")
            if PROFILE["photo_path"].exists():
                st.image(
                    str(PROFILE["photo_path"]),
                    caption=f"{PROFILE['name']} — {PROFILE['current_year']}",
                    width=260,
                    alt="Harshad Kakde passport-style profile photograph",
                )
            st.markdown(f"**Location:** {PROFILE['location']}")
            st.markdown(f"**Email:** `{PROFILE['email']}`")
            st.markdown(f"**Expected Graduation:** {PROFILE['expected_graduation']}")

# 2. PLAYER PROFILE (About Me)
elif section == "PLAYER PROFILE":
    st.header("01 // Player Profile")
    col_photo, col_bio = st.columns([1, 2], gap="large")

    with col_photo:
        with st.container(border=True):
            if PROFILE["photo_path"].exists():
                st.image(
                    str(PROFILE["photo_path"]),
                    caption=PROFILE["name"],
                    width="stretch",
                    alt="Harshad Kakde passport-style profile photograph",
                )
            st.markdown(f"**Role:** {PROFILE['role']}")
            st.markdown(f"**Location:** {PROFILE['location']}")
            st.markdown(f"**Email:** `{PROFILE['email']}`")
            st.link_button("GitHub Profile", PROFILE["github_url"], width="stretch")
            st.link_button("LinkedIn Profile", PROFILE["linkedin_url"], width="stretch")

    with col_bio:
        with st.container(border=True):
            st.subheader("Career Objective")
            st.write(PROFILE["objective"])

        with st.container(border=True):
            st.subheader("Core Player Strengths")
            for name, _, tag in SKILL_GROUPS["Core Strengths"]:
                st.markdown(f"- **{name}** — `{tag}`")

        with st.container(border=True):
            st.subheader("Focus Sectors")
            st.pills(
                "Focus Areas",
                ["Artificial Intelligence (AI)", "Machine Learning", "Web Development", "Cloud Computing"],
                selection_mode="single",
                label_visibility="collapsed",
            )

# 3. SKILL STATS
elif section == "SKILL STATS":
    st.header("02 // Skill Stats & Player Attributes")
    cols = st.columns(2, gap="large")
    for idx, (category, items) in enumerate(SKILL_GROUPS.items()):
        with cols[idx % 2]:
            with st.container(border=True):
                st.subheader(category)
                for skill_name, level, tag in items:
                    st.markdown(f"**{skill_name}** · `{tag}` — **{level}%**")
                    st.progress(level / 100)

# 4. MISSIONS (Projects)
elif section == "MISSIONS":
    st.header("03 // Featured Missions")
    with st.container(border=True):
        st.badge("MISSION 01 // ACTIVE MISSION", color="orange")
        st.subheader("Grievance IQ — AI Powered Root Cause Intelligence & Repeat Complaint Prevention")
        st.write(
            "An AI-powered intelligence concept and project focused on identifying root causes "
            "behind recurring grievances and preventing repeat complaints through structured pattern analysis."
        )
        st.markdown("**Mission Objectives:**")
        st.markdown(
            "- Analyze incoming complaint patterns to surface underlying root causes rather than surface symptoms.\n"
            "- Flag repeat complaint clusters early to support faster resolution and preventive action.\n"
            "- Combine AI-driven reasoning with structured reporting for clear decision-making."
        )
        st.markdown("**Technologies:** `Python` · `AI / ML` · `Root Cause Analysis` · `Claude`")
        st.link_button("View GitHub Profile", PROFILE["github_url"], icon=":material/code:")

    with st.container(border=True):
        st.subheader("More Missions in Development")
        st.write(
            "Follow my GitHub profile for upcoming AI/ML, Python, and Web Development builds "
            "as I progress through B.Tech AIML."
        )
        st.link_button(f"@{PROFILE['github_handle']}", PROFILE["github_url"])

# 5. EDUCATION
elif section == "EDUCATION":
    st.header("04 // Academic Timeline")
    for edu in EDUCATION_ITEMS:
        with st.container(border=True):
            c1, c2 = st.columns([3, 1])
            with c1:
                st.badge(edu["status"], color="green" if "CURRENT" in edu["status"] else "gray")
                st.subheader(edu["degree"])
                st.markdown(f"**{edu['institution']}** · {edu['board']}")
                st.write(edu["detail"])
            with c2:
                st.caption(edu["period"])
                st.caption(edu["location"])

# 6. ACHIEVEMENTS
elif section == "ACHIEVEMENTS":
    st.header("05 // Certifications & Badges")
    cols = st.columns(3, gap="medium")
    for idx, (title, issuer, category, badge) in enumerate(CERTIFICATIONS):
        with cols[idx % 3]:
            with st.container(border=True):
                st.badge(badge, color="green" if category == "Technical" else "orange")
                st.subheader(title)
                st.caption(f"{category} • Issued by {issuer}")

# 7. CONTACT
elif section == "CONTACT":
    st.header("06 // Establish Comms")
    col_info, col_form = st.columns([1, 1.3], gap="large")

    with col_info:
        with st.container(border=True):
            st.subheader("Direct Channels")
            st.markdown(f"**Email:** `{PROFILE['email']}`")
            st.markdown(f"**Location:** {PROFILE['location']}")
            st.link_button("GitHub", PROFILE["github_url"], width="stretch")
            st.link_button("LinkedIn", PROFILE["linkedin_url"], width="stretch")

    with col_form:
        with st.container(border=True):
            st.subheader("Send Dispatch Message")
            with st.form("contact_form", clear_on_submit=True):
                sender_name = st.text_input("Your Name", placeholder="Enter your name")
                sender_email = st.text_input("Your Email", placeholder="you@example.com")
                sender_msg = st.text_area(
                    "Message",
                    placeholder="Write your message, project idea, or internship opportunity...",
                )
                submitted = st.form_submit_button("Transmit Message", type="primary")
                if submitted:
                    if not sender_name or not sender_email or not sender_msg:
                        st.warning("Please fill in your name, email, and message.")
                    else:
                        subject = quote(f"Portfolio Inquiry from {sender_name}")
                        body = quote(f"Name: {sender_name}\nEmail: {sender_email}\n\n{sender_msg}")
                        mailto = f"mailto:{PROFILE['email']}?subject={subject}&body={body}"
                        st.success("Message prepared! Click below to send via your email client:")
                        st.link_button("Open Email Client", mailto)
