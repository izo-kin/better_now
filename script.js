const toggleBtn = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const body = document.body;

  // Load saved theme
  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-theme");
    themeIcon.classList.replace("fa-moon", "fa-sun");
  }

  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark-theme");

    if (body.classList.contains("dark-theme")) {
      themeIcon.classList.replace("fa-moon", "fa-sun");
      localStorage.setItem("theme", "dark");
    } else {
      themeIcon.classList.replace("fa-sun", "fa-moon");
      localStorage.setItem("theme", "light");
    }
  });

/* nav toggle*/
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");
const overlay = document.getElementById("overlay");

function openMobileNav() {
  mobileNav.style.transform = "translateX(0)";
  overlay.style.display = "block";
}

function closeMobileNav() {
  mobileNav.style.transform = "translateX(-100%)";
  overlay.style.display = "none";
}

navToggle.addEventListener("click", openMobileNav);
overlay.addEventListener("click", closeMobileNav);

// Close menu on link click
mobileNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeMobileNav);
});

document.getElementById('classForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const phone = this.querySelector('input[placeholder="Valid Phone Number"]').value;
  const whatsapp = this.querySelector('input[placeholder="WhatsApp Number"]').value;

  // Save phone or WhatsApp as unique user ID
  localStorage.setItem('userId', phone); // or whatsapp

  // Proceed with form submission via fetch/ajax
  const formData = new FormData(this);

  fetch('save_registration.php', {
    method: 'POST',
    body: formData
  })
  .then(res => res.text())
  .then(data => {
    document.getElementById("formMessage").innerHTML = `
      <div class="alert alert-success">${data}</div>
      <button id="requestKeyBtn" class="btn btn-success mt-3">Request Enrollment Key</button>
    `;
    this.reset();

    // Optional: request key button handler
    document.getElementById("requestKeyBtn").addEventListener("click", function () {
      const className = document.getElementById("className").value;
      const teacherNumber = "2567XXXXXXXX";
      const message = encodeURIComponent(
        `Hello teacher, I have registered for the ${className}. Please send me my enrollment key.`
      );
      window.open(`https://wa.me/${teacherNumber}?text=${message}`, "_blank");
    });
  });
});

/*slider*/
  const track = document.getElementById('autoLine');
  const totalSlides = track.children.length;
  let slideIndex = 0;
  let slideTimer = null;

  function moveToSlide(i) {
    track.style.transform = `translateX(-${i * 100}%)`;
  }

  function startAutoSlide() {
    slideTimer = setInterval(() => {
      slideIndex = (slideIndex + 1) % totalSlides;
      moveToSlide(slideIndex);
    }, 5000);
  }

  function stopAutoSlide() {
    clearInterval(slideTimer);
  }

  function toggleText(elem) {
    const info = elem.parentElement.querySelector('.infoBox');
    info.style.display = 'flex';
    stopAutoSlide(); // Pause auto-slide when reading
  }

  function closeText(closeBtn) {
    const info = closeBtn.parentElement;
    info.style.display = 'none';
    startAutoSlide(); // Resume auto-slide
  }

  // Start on page load
  startAutoSlide();

  /*live announcements*/
  const announcements = [
    "Discipleship evanglism class intake resumes",
    "Transformation Class resumes this Saturday at 10am.",
    "Join the Encounter Class next Sunday — Registration now open.",
    "Festival of Life Season is on.",
    "Support Church Projects directly here — God bless your giving."
  ];

  let current = 0;
  let isPaused = false;
  let isReadingAll = false;
  const announcementEl = document.getElementById("announcement");
  const overlayEl = document.getElementById("listeningOverlay");

  function loopAnnouncements() {
    if (isPaused || isReadingAll) return;
    const currentText = announcements[current];
    typeWriterEffect(currentText, () => {
      current = (current + 1) % announcements.length;
      setTimeout(() => {
        if (!isPaused && !isReadingAll) loopAnnouncements();
      }, 1000);
    });
  }

  function typeWriterEffect(text, callback, i = 0) {
    if (i === 0) announcementEl.textContent = "";
    if (i < text.length) {
      announcementEl.textContent += text.charAt(i);
      setTimeout(() => typeWriterEffect(text, callback, i + 1), 110);
    } else {
      if (callback) callback();
    }
  }

  function startReadingAll() {
    isPaused = true;
    isReadingAll = true;
    overlayEl.classList.remove("d-none");
    announcementEl.textContent = "";
    speechSynthesis.cancel();
    readAllSequentially(0);
  }

  function readAllSequentially(index) {
    if (index >= announcements.length) {
      stopReadingAll();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(announcements[index]);
    utterance.onend = () => readAllSequentially(index + 1);
    speechSynthesis.speak(utterance);
  }

  function stopReadingAll() {
    speechSynthesis.cancel();
    isReadingAll = false;
    overlayEl.classList.add("d-none");
    isPaused = false;
    loopAnnouncements();
  }

  // Start the loop
  loopAnnouncements();

  //church growth section
  const readMoreBtn = document.querySelector(".read-more-btn");
  const moreText = document.querySelector(".more-text");
  const shortText = document.querySelector(".short-text");

  readMoreBtn.addEventListener("click", () => {
    if (moreText.style.display === "none" || moreText.style.display === "") {
      moreText.style.display = "inline";
      shortText.style.display = "none";
      readMoreBtn.textContent = "Read Less";
    } else {
      moreText.style.display = "none";
      shortText.style.display = "inline";
      readMoreBtn.textContent = "Read More";
    }
  });

  /*join classes*/
 function promptJoin(className) {
  const formFields = document.getElementById('formFields');
  const hiddenClass = document.getElementById('className');
  formFields.innerHTML = '';
  hiddenClass.value = className; // Save class name

  if (className === 'Encounter Class') {
    formFields.innerHTML = `
      <p class="mt-4">Join Encounter Class starting on next Sunday.</p>
      <input type="text" name="fullName" class="form-control mb-2" placeholder="Full Name" required>
      <input type="text" name="lineage" class="form-control mb-2" placeholder="Lineage (or type 'No Lineage')" required>
      <input type="text" name="reason" class="form-control mb-2" placeholder="Reason for joining" required>
      <input type="tel" name="phone" class="form-control mb-2" placeholder="Valid Phone Number" required>
      <input type="tel" name="whatsapp" class="form-control mb-2" placeholder="WhatsApp Number" required>
    `;
  } else if (className === 'Discipleship Class') {
    formFields.innerHTML = `
      <p class="mt-4">Would you like to join physically or online?</p>
      <select name="mode" class="form-select mb-2" onchange="handleDiscipleshipOption(this.value)">
        <option value="">Select option</option>
        <option value="Physical">Physical</option>
        <option value="Online">Online</option>
      </select>
      <div id="discipleshipExtra"></div>
    `;
  } else if (className === 'Continuing Class') {
    formFields.innerHTML = `
      <input type="tel" name="phone" class="form-control mb-2" placeholder="Your Phone Number" required>
      <input type="text" name="stoppedClass" class="form-control mb-2" placeholder="Class you stopped in" required>
      <input type="text" name="timePassed" class="form-control mb-2" placeholder="Time that has passed since" required>
      <input type="text" name="reason" class="form-control mb-2" placeholder="Reason to continue" required>
    `;
  }

  const modal = new bootstrap.Modal(document.getElementById('joinClassModal'));
  modal.show();
}

function handleDiscipleshipOption(option) {
  const container = document.getElementById('discipleshipExtra');
  if (option === 'Online') {
    container.innerHTML = `
      <input type="tel" name="whatsapp" class="form-control mb-2" placeholder="Your WhatsApp Number" required>
      <p class="text-success mt-4">A message will be sent to the admin’s WhatsApp for online discipleship.</p>
    `;
  } else if (option === 'Physical') {
    container.innerHTML = `
      <input type="text" name="fullName" class="form-control mb-2" placeholder="Full Name" required>
      <input type="tel" name="phone" class="form-control mb-2" placeholder="Valid Phone Number" required>
      <input type="tel" name="whatsapp" class="form-control mb-2" placeholder="WhatsApp Number" required>
      <p class="text-info mt-4">Your request will be forwarded to the physical class admin via WhatsApp.</p>
    `;
  } else {
    container.innerHTML = '';
  }
}
document.getElementById("classForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Stop normal form submit

  const form = e.target;
  const formData = new FormData(form);

  fetch("save_class.php", {
    method: "POST",
    body: formData,
  })
    .then((response) => response.text())
    .then((data) => {
      // Show success + "Request Key" button
      document.getElementById("formMessage").innerHTML = `
        <div class="alert alert-success">${data}</div>
        <button id="requestKeyBtn" class="btn btn-success mt-3">Request Enrollment Key</button>
      `;

      // Add WhatsApp request click handler
      document.getElementById("requestKeyBtn").addEventListener("click", function () {
        const className = document.getElementById("className").value;
        const teacherNumber = "2567XXXXXXXX"; // <-- Replace with teacher’s WhatsApp number (international format, no +)

        const message = encodeURIComponent(
          `Hello teacher, I have registered for the ${className}. Please send me my enrollment key.`
        );

        // Open WhatsApp chat
        window.open(`https://wa.me/${teacherNumber}?text=${message}`, "_blank");
      });

      // Reset form fields
      form.reset();
    })
    .catch((error) => {
      document.getElementById("formMessage").innerHTML =
        `<div class="alert alert-danger">❌ Something went wrong. Please try again.</div>`;
      console.error("Error:", error);
    });
});


/*video testimonies*/
function loadVideo(container) {
    const video = container.querySelector('video');
    const mainVideo = document.getElementById('main-video');
    const caption = video.getAttribute('data-caption');

    mainVideo.src = video.src;
    mainVideo.play();fullBookList

    document.getElementById('video-caption').textContent = caption;
  }

/*enter classes*/
 const enterBtn = document.getElementById("enterBtn");
    const mainSection = document.getElementById("mainSection");
    const levelsSection = document.getElementById("levelsSection");
    const classesSection = document.getElementById("classesSection");
    const topicsSection = document.getElementById("topicsSection");
    const classesTitle = document.getElementById("classesTitle");
    const classesList = document.getElementById("classesList");
    const topicsTitle = document.getElementById("topicsTitle");
    const topicsList = document.getElementById("topicsList");

    const data = {
      1: ["Encounter", "Transformation", "Membership"],
      2: ["Bethel Class", "Servant's Heart", "Christology"],
      3: ["Shepherd Class"]
    };

    // Audio topics (replace 'audio/topicX.mp3' with your real MP3 paths)
    const topicsData = {
  "Encounter": ["audio/encounter1.mp3", "audio/encounter2.mp3", "pdf/encounter-guide.pdf"],
  "Transformation": ["audio/transformation1.mp3", "audio/transformation2.mp3"],
  "Membership": ["audio/membership1.mp3"],
  "Bethel Class": ["audio/bethel1.mp3", "pdf/bethel.pdf"],
  "Servant's Heart": ["audio/servant1.mp3"],
  "Christology": ["audio/christology1.mp3"],
  "Shepherd Class": ["audio/shepherd1.mp3"]
    };

    enterBtn.addEventListener("click", () => {
      mainSection.classList.add("hidden");
      levelsSection.classList.remove("hidden");
    });

    function showClasses(level) {
      levelsSection.classList.add("hidden");
      classesSection.classList.remove("hidden");
      classesTitle.textContent = "Level " + level + " Classes";
      classesList.innerHTML = "";
      data[level].forEach(cls => {
        const btn = document.createElement("button");
        btn.className = "btn btn-outline-dark";
        btn.textContent = cls;
        btn.onclick = () => showTopics(cls);
        classesList.appendChild(btn);
      });
    }

  async function showTopics(className) {
  const requiresRegistration = ["Encounter", "Discipleship"]; // classes requiring registration
  let userId = null;

  if (requiresRegistration.includes(className)) {
    userId = localStorage.getItem('userId'); // get userId from registration
    if (!userId) {
      alert(`You must register first to access ${className} class materials.`);
      // Optionally, open your registration modal
      const modal = new bootstrap.Modal(document.getElementById('joinClassModal'));
      modal.show();
      return;
    }
  }

  // Prompt for enrollment key
  const userKey = prompt(`Enter your enrollment key for ${className}:`);
  if (!userKey) return;

  try {
    // If userId exists, pass it to validate_key.php, otherwise skip userId
    const url = userId 
      ? `validate_key.php?key=${encodeURIComponent(userKey)}&user=${encodeURIComponent(userId)}`
      : `validate_key.php?key=${encodeURIComponent(userKey)}`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.valid) {
      alert(`❌ Invalid or already used key! This key belongs to: ${data.className}`);
      return;
    }

    // Mark as used if registration is required
    if (userId) {
      await fetch(`validate_key.php?key=${encodeURIComponent(userKey)}&user=${encodeURIComponent(userId)}&markUsed=1`);
    }

    // Show topics (audio + PDF)
    classesSection.classList.add("hidden");
    topicsSection.classList.remove("hidden");
    topicsTitle.textContent = className + " - Topics";
    topicsList.innerHTML = "";

    topicsData[className].forEach((src, i) => {
      const div = document.createElement("div");
      div.className = "card p-3 shadow-sm mb-3";

      let content = '';
      if (src.endsWith('.mp3')) {
        content = `<audio controls id="${className}-topic${i}">
                     <source src="${src}" type="audio/mpeg">
                     Your browser does not support audio playback.
                   </audio>`;
      } else if (src.endsWith('.pdf')) {
        content = `<a href="${src}" target="_blank" class="btn btn-outline-primary">View PDF</a>`;
      }

      div.innerHTML = `<h5>Topic ${i + 1} - ${className}</h5>${content}`;
      topicsList.appendChild(div);

      // Restore audio playback
      if (src.endsWith('.mp3')) {
        const audio = div.querySelector("audio");
        const key = `${className}-topic${i}`;
        const saved = JSON.parse(localStorage.getItem(key));
        if (saved && (Date.now() - saved.time) < FIVE_SECONDS) {
          audio.currentTime = saved.position;
        }
        audio.addEventListener("timeupdate", () => {
          localStorage.setItem(key, JSON.stringify({ position: audio.currentTime, time: Date.now() }));
        });
      }
    });

  } catch (err) {
    console.error(err);
    alert("Error validating enrollment key. Try again later.");
  }
}

    function goBack(sectionId) {
      [mainSection, levelsSection, classesSection, topicsSection].forEach(sec => sec.classList.add("hidden"));
      document.getElementById(sectionId).classList.remove("hidden");
    }

    // LocalStorage expiry time
    const FIVE_SECONDS = 5000; // 5 seconds
    // const FIVE_SECONDS = 3000; // 3 seconds (for testing)
  
    // ===== ENTER CLASSES — PROGRESS + GATING + EXAM =====

// Map class names shown in UI -> class_id from backend
let CLASS_INDEX = {}; // { "Encounter": 1, ... }
let CLASS_META = {};  // { id: {name, level, is_registration_required} }
let currentClassId = null;
let currentClassName = null;

// Bootstrap modals
let enrollKeyModal;
let examModal;

document.addEventListener('DOMContentLoaded', () => {
  // Prepare modals
  enrollKeyModal = new bootstrap.Modal(document.getElementById('enrollKeyModal'));
  examModal = new bootstrap.Modal(document.getElementById('examModal'));

  // Fetch classes list from backend so we know ids + registration rules
  fetch('get_classes.php')
    .then(r => r.json())
    .then(j => {
      if (Array.isArray(j.classes)) {
        j.classes.forEach(c => {
          CLASS_INDEX[c.name] = c.id;
          CLASS_META[c.id] = c;
        });
      }
    })
    .catch(() => { /* fail silently; you can still run with manual mapping if needed */ });
});

// Reuse your existing handles:

// Progress UI
const classProgressWrap = document.getElementById('classProgressWrap');
const classProgressBar  = document.getElementById('classProgressBar');
const topicsHint        = document.getElementById('topicsHint');

// Your existing data mapping (UI-only). We’ll still use this to paint buttons.
// Show classes per level (unchanged)
function showClasses(level) {
  levelsSection.classList.add("hidden");
  classesSection.classList.remove("hidden");
  classesTitle.textContent = "Level " + level + " Classes";
  classesList.innerHTML = "";
  data[level].forEach(cls => {
    const btn = document.createElement("button");
    btn.className = "btn btn-outline-dark";
    btn.textContent = cls;
    btn.onclick = () => gateAndShowTopics(cls);
    classesList.appendChild(btn);
  });
}

// === GATE + LOAD TOPICS ===
function gateAndShowTopics(className) {
  currentClassName = className;
  currentClassId   = CLASS_INDEX[className] || null;

  if (!currentClassId) {
    alert("Class is not configured on the server. Please add it in the database (classes table).");
    return;
  }

  // 1) If class requires registration, the server will 401 if not logged in when we ask for progress.
  // 2) If class does NOT require registration, we still need an active enrollment (enrollment key).
  //    We check if the user already has an active enrollment; if not, prompt for key.

  // First check if user has an active enrollment for this class
  fetch(`check_enrollment.php?class_id=${currentClassId}`)
    .then(r => r.json())
    .then(res => {
      if (res.error && res.code === 401) {
        // Not logged in
        if (CLASS_META[currentClassId]?.is_registration_required == 1) {
          alert("Please register / log in to access this class.");
          return;
        } else {
          // Even for non-registered classes we need a user session to save progress.
          alert("Please log in to proceed.");
          return;
        }
      }

      if (res.enrolled === true) {
        // Already enrolled -> proceed to topics
        showTopics(currentClassName);
      } else {
        // Not enrolled -> ask for key
        showEnrollKeyModal();
      }
    })
    .catch(() => {
      alert("Network error. Please try again.");
    });
}

function showEnrollKeyModal() {
  document.getElementById('enrollKeyInput').value = '';
  document.getElementById('enrollKeyMsg').style.display = 'none';
  enrollKeyModal.show();
}

// Validate key
document.getElementById('submitEnrollKeyBtn').addEventListener('click', () => {
  const key = (document.getElementById('enrollKeyInput').value || '').trim();
  if (!key) return;

  fetch('validate_key.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ class_id: currentClassId, enrolKey: key })
  })
  .then(r => r.json())
  .then(j => {
    if (j.ok) {
      enrollKeyModal.hide();
      showTopics(currentClassName);
    } else {
      const msg = document.getElementById('enrollKeyMsg');
      msg.textContent = j.error || 'Invalid key';
      msg.style.display = 'block';
    }
  })
  .catch(() => {
    const msg = document.getElementById('enrollKeyMsg');
    msg.textContent = 'Server error. Try again.';
    msg.style.display = 'block';
  });
});

// === RENDER TOPICS + PROGRESS ===
function showTopics(className) {
  classesSection.classList.add("hidden");
  topicsSection.classList.remove("hidden");
  topicsTitle.textContent = className + " - Topics";
  topicsList.innerHTML = "";

  // Pull progress + topics from backend
  fetch(`get_progress.php?class_id=${currentClassId}`)
    .then(r => r.json())
    .then(j => {
      if (j.error) {
        alert(j.error);
        return;
      }

      // Progress
      updateProgress(j.progress_percent);

      topicsHint.style.display = 'block';
      const completedSet = new Set(j.completed_topic_ids || []);
      const unlockedMap  = j.unlocked_map || {};
      const topics       = j.topics || [];

      // Render each topic (locked / unlocked)
      topics.forEach((t, i) => {
        const isDone = completedSet.has(t.id);
        const unlocked = !!unlockedMap[t.id];

        const card = document.createElement('div');
        card.className = "card p-3 shadow-sm mb-3";
        card.innerHTML = `
          <div class="d-flex justify-content-between align-items-center">
            <h5 class="mb-0">Topic ${t.order_index}: ${t.title}</h5>
            ${isDone ? '<span class="badge bg-success">Done</span>' : (unlocked ? '<span class="badge bg-info text-dark">Unlocked</span>' : '<span class="badge bg-secondary">Locked</span>')}
          </div>
          <div class="mt-2 d-flex gap-2 flex-wrap">
            ${renderResourceBtn('PDF', t.id, unlocked)}
            ${renderResourceBtn('Audio', t.id, unlocked)}
          </div>
        `;
        topicsList.appendChild(card);
      });

      // Exam button (only if all topics completed)
      if (j.all_topics_completed) {
        const btn = document.createElement('button');
        btn.className = "btn btn-primary mt-2";
        btn.textContent = "Start Final Exam";
        btn.onclick = startExam;
        topicsList.appendChild(btn);
      }
    })
    .catch(() => alert('Failed to load topics. Please try again.'));
}

function renderResourceBtn(kind, topicId, unlocked) {
  const disabled = unlocked ? '' : 'disabled';
  return `
    <button class="btn btn-outline-success ${disabled}" data-kind="${kind.toLowerCase()}" data-topic="${topicId}">
      ${kind === 'PDF' ? '📄' : '🎧'} ${kind}
    </button>
  `;
}

function updateProgress(percent) {
  classProgressWrap.style.display = 'block';
  classProgressBar.style.width = `${percent}%`;
  classProgressBar.textContent = `${percent}%`;
}

// Delegate clicks for PDF/Audio buttons
topicsList.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-kind]');
  if (!btn) return;

  const kind = btn.getAttribute('data-kind'); // 'pdf' | 'audio'
  const topicId = parseInt(btn.getAttribute('data-topic'), 10);

  // Mark as completed on server, then refresh UI
  fetch('save_progress.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      class_id: currentClassId,
      topic_id: topicId,
      resource_type: kind
    })
  })
  .then(r => r.json())
  .then(j => {
    if (j.error) {
      alert(j.error);
      return;
    }
    updateProgress(j.progress_percent);
    // Re-render topics to update lock/done badges + show exam if now complete
    showTopics(currentClassName);
  })
  .catch(() => alert('Could not save progress. Try again.'));
});

// === EXAM ===
function startExam() {
  // Load questions
  fetch(`start_exam.php?class_id=${currentClassId}`)
    .then(r => r.json())
    .then(j => {
      if (j.error) { alert(j.error); return; }
      const form = document.getElementById('examForm');
      const result = document.getElementById('examResult');
      result.innerHTML = '';
      form.innerHTML = '';

      const questions = j.questions || [];
      if (!questions.length) {
        form.innerHTML = '<div class="alert alert-warning">No questions configured.</div>';
        document.getElementById('submitExamBtn').disabled = true;
        examModal.show();
        return;
      }

      questions.forEach((q, idx) => {
        const block = document.createElement('div');
        block.className = 'mb-3 p-2 border rounded';
        block.innerHTML = `
          <div class="fw-bold mb-2">${idx+1}. ${escapeHtml(q.question)}</div>
          ${renderOpt('A', q)} ${renderOpt('B', q)} ${renderOpt('C', q)} ${renderOpt('D', q)}
          <input type="hidden" name="qid" value="${q.id}">
        `;
        form.appendChild(block);
      });

      document.getElementById('submitExamBtn').disabled = false;
      examModal.show();
    })
    .catch(() => alert('Failed to start exam. Try again.'));
}

function renderOpt(letter, q) {
  const val = q['opt_' + letter.toLowerCase()];
  const name = `q_${q.id}`;
  return `
    <div class="form-check">
      <input class="form-check-input" type="radio" name="${name}" value="${letter}">
      <label class="form-check-label">${escapeHtml(val)}</label>
    </div>
  `;
}
function escapeHtml(s){ return (s||'').replace(/[&<>"']/g, m=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }

// Submit exam
document.getElementById('submitExamBtn').addEventListener('click', () => {
  const form = document.getElementById('examForm');
  const inputs = form.querySelectorAll('input[type="hidden"][name="qid"]');
  const answers = [];
  inputs.forEach(h => {
    const qid = parseInt(h.value, 10);
    const chosen = form.querySelector(`input[name="q_${qid}"]:checked`);
    if (chosen) {
      answers.push({ question_id: qid, chosen_opt: chosen.value });
    }
  });

  if (answers.length === 0) {
    alert('Please answer at least one question.');
    return;
  }

  fetch('submit_exam.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ class_id: currentClassId, answers })
  })
  .then(r => r.json())
  .then(j => {
    const result = document.getElementById('examResult');
    if (j.error) {
      result.innerHTML = `<div class="alert alert-danger">${j.error}</div>`;
      return;
    }
    const badge = j.status === 'passed' ? 'success' : 'warning';
    result.innerHTML = `
      <div class="alert alert-${badge}">
        <div><strong>Score:</strong> ${j.score}%</div>
        <div><strong>Status:</strong> ${j.status.toUpperCase()}</div>
      </div>
    `;
    // Optionally refresh topics to hide exam button or update UI
    showTopics(currentClassName);
  })
  .catch(() => {
    const result = document.getElementById('examResult');
    result.innerHTML = `<div class="alert alert-danger">Submission failed. Please try again.</div>`;
  });
});

  /* Recorded video sessions with unlock + comments */
document.addEventListener("DOMContentLoaded", () => {
  const videoData = [
    {id:1,className:"Encounter",title:"Introduction",teacher:"John Doe",whatsapp:"256701234567",video:"encounter1.mp4",profile:"tich.png",date:"19 Aug 2025"},
    {id:2,className:"Transformation",title:"Faith and Obedience",teacher:"Mary Jane",whatsapp:"256701234568",video:"trans1.mp4",profile:"tich.png",date:"18 Aug 2025"},
    {id:3,className:"Membership",title:"Prayer and Devotion",teacher:"Peter Smith",whatsapp:"256701234569",video:"member1.mp4",profile:"tich.png",date:"17 Aug 2025"},
    // Add more mapped to your classes...
  ];

  const videoContainer = document.getElementById("videoContainer");
  const pagination = document.getElementById("pagination");
  const searchInput = document.getElementById("videoSearch");
  const classTabs = document.querySelectorAll('#classTabs .nav-link');

  let filteredVideos = [...videoData];
  const videosPerPage = 3;
  let currentPage = 1;

  function renderVideos() {
    videoContainer.innerHTML = "";
    const start = (currentPage-1)*videosPerPage;
    const end = start + videosPerPage;
    const pageVideos = filteredVideos.slice(start,end);

    pageVideos.forEach(video => {
      const card = document.createElement('div');
      card.className = "col-12 col-md-6 col-lg-4 video-card";
      card.dataset.videoId = video.id;
      card.dataset.class = video.className;

      card.innerHTML = `
        <div class="card shadow-sm hover-card h-100">
          <video class="card-img-top w-100" controls>
            <source src="${video.video}" type="video/mp4">
          </video>
          <div class="card-body">
            <h5 class="card-title">Class Title: ${video.title}</h5>
            <div class="d-flex align-items-center mb-2">
              <img src="${video.profile}" class="rounded-circle me-2" style="width:50px;height:50px;">
              <div>
                <p class="mb-0"><strong>Teacher:</strong> ${video.teacher}</p>
                <small class="text-muted">Uploaded: ${video.date} | Class: ${video.className}</small>
              </div>
            </div>
            <a href="#" class="btn btn-dark btn-sm mb-2 w-100 whatsapp-btn">Ask a Question via WhatsApp</a>
            
            <div class="comments-section mt-3" style="display:none;">
              <h6>Comments</h6>
              <ul class="list-group mb-2 comments-list"></ul>
              <div class="input-group mb-2">
                <input type="text" class="form-control name-input" placeholder="Your name">
              </div>
              <div class="input-group">
                <input type="text" class="form-control comment-input" placeholder="Write a comment...">
                <button class="btn btn-primary post-btn">Post</button>
              </div>
            </div>
          </div>
        </div>
      `;
      videoContainer.appendChild(card);
    });

    setupVideoCards();
    renderPagination();
  }

  function renderPagination() {
    pagination.innerHTML = "";
    const pageCount = Math.ceil(filteredVideos.length / videosPerPage);
    for(let i=1;i<=pageCount;i++){
      const li = document.createElement('li');
      li.className = `page-item ${i===currentPage?'active':''}`;
      li.innerHTML = `<a class="page-link" href="#">${i}</a>`;
      li.addEventListener('click', e=>{
        e.preventDefault();
        currentPage=i;
        renderVideos();
      });
      pagination.appendChild(li);
    }
  }

  // Search
  searchInput.addEventListener('input', e=>{
    const term = e.target.value.toLowerCase();
    filteredVideos = videoData.filter(v=>{
      return v.title.toLowerCase().includes(term) || v.teacher.toLowerCase().includes(term);
    });
    currentPage = 1;
    renderVideos();
  });

  // Class Tabs
  classTabs.forEach(tab=>{
    tab.addEventListener('click', e=>{
      e.preventDefault();
      classTabs.forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      const cls = tab.dataset.class;
      filteredVideos = cls==='All'? [...videoData] : videoData.filter(v=>v.className===cls);
      currentPage = 1;
      renderVideos();
    });
  });

  // Load comments
  async function loadComments(videoId, listEl){
    listEl.innerHTML = "<li class='list-group-item text-muted'>Loading...</li>";
    let res = await fetch(`get_comments.php?video_id=${videoId}`);
    let comments = await res.json();
    listEl.innerHTML = "";
    if(comments.length===0){
      listEl.innerHTML = "<li class='list-group-item text-muted'>No comments yet</li>";
    } else {
      comments.forEach(c=>{
        const li = document.createElement('li');
        li.className = "list-group-item";
        li.textContent = `${c.commenter_name}: ${c.comment}`;
        listEl.appendChild(li);
      });
    }
  }

  // Setup cards
  function setupVideoCards() {
    document.querySelectorAll('.video-card').forEach(card=>{
      const videoId = card.dataset.videoId;
      const className = card.dataset.class;
      const videoElement = card.querySelector('video');
      const commentsSection = card.querySelector('.comments-section');
      const commentsList = card.querySelector('.comments-list');
      const commentInput = card.querySelector('.comment-input');
      const nameInput = card.querySelector('.name-input');
      const postBtn = card.querySelector('.post-btn');
      const whatsappBtn = card.querySelector('.whatsapp-btn');

      // Unlock logic
      videoElement.addEventListener('play', async (e)=>{
        if(!card.dataset.unlocked){
          e.preventDefault();
          videoElement.pause();

          let response = await fetch(`get_enrollment_key.php?class=${encodeURIComponent(className)}`);
          let data = await response.json();
          const correctKey = data.key;

          if (!correctKey) {
            alert("No enrollment key found. Contact your teacher.");
            return;
          }

          const enteredKey = prompt(`Enter the enrollment key for ${className}:`);
          if(enteredKey === correctKey){
            // Register unlock
            let unlockRes = await fetch("unlock_class.php", {
              method:"POST",
              headers:{"Content-Type":"application/json"},
              body: JSON.stringify({class: className, key: enteredKey})
            });
            let unlockOut = await unlockRes.json();

            if(unlockOut.status === "success"){
              card.dataset.unlocked = true;
              commentsSection.style.display = "block";
              loadComments(videoId, commentsList);
              videoElement.play();
            } else {
              alert("Key validation failed on server");
            }
          } else {
            alert("Incorrect key. Try again.");
          }
        }
      });

      // Post comment
      postBtn.addEventListener('click', async ()=>{
        if(!card.dataset.unlocked){
          alert("Unlock the class first!");
          return;
        }
        const text = commentInput.value.trim();
        const name = nameInput.value.trim();
        if(!text || !name){
          alert("Enter your name and comment");
          return;
        }
        let res = await fetch("post_comment.php", {
          method:"POST",
          headers:{"Content-Type":"application/json"},
          body: JSON.stringify({video_id: videoId, name:name, comment:text, class: className})
        });
        let out = await res.json();
        if(out.status==="success"){
          commentInput.value="";
          loadComments(videoId, commentsList);
        } else {
          alert(out.msg || "Error posting comment");
        }
      });

      // WhatsApp
      whatsappBtn.addEventListener('click', e=>{
        e.preventDefault();
        const teacher = card.querySelector('.card-title').textContent;
        const message = encodeURIComponent(`Hello, I have a question about '${teacher}'`);
        const phone = card.dataset.whatsapp;
        window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
      });
    });
  }

  renderVideos();
});
  
  /*bible quiz*/
  const questions = [
    { q: "What is the first book of the Bible?", a: "Genesis" },
    { q: "Who built the ark?", a: "Noah" },
    { q: "Name the mountain where Moses received the Ten Commandments.", a: "Mount Sinai" },
    { q: "Who betrayed Jesus?", a: "Judas" },
    { q: "Which prophet was swallowed by a fish?", a: "Jonah" },
    { q: "What did David use to defeat Goliath?", a: "Slingshot" },
    { q: "Who was the mother of Jesus?", a: "Mary" },
    { q: "Name the sea that parted for Moses.", a: "Red Sea" },
    { q: "How many disciples did Jesus have?", a: "12" },
    { q: "Who denied Jesus three times?", a: "Peter" }
  ];

  const nextFriday = () => {
    const today = new Date();
    const day = today.getDay();
    const diff = (5 + 7 - day) % 7 || 7; 
    let friday = new Date(today);
    friday.setDate(today.getDate() + diff);
    friday.setHours(0,0,0,0);
    return friday;
  };

  const quizDuration = 120; // seconds
  const quizValidHours = 24;
  const adminWhatsappNumber = "256741306237";

  const preQuizDiv = document.getElementById("pre-quiz");
  const startBtn = document.getElementById("start-quiz-btn");
  const quizForm = document.getElementById("quiz-form");
  const quizQuestionsDiv = document.getElementById("quiz-questions");
  const submitBtn = quizForm.querySelector("button[type='submit']");
  const attemptTimerDiv = document.getElementById("attempt-timer");
  const lineageWarning = document.getElementById("lineage-warning");
  const postQuizMessage = document.getElementById("post-quiz-message");
  const quizCountdown = document.getElementById("quiz-countdown");
  const verseTodayDiv = document.getElementById("verse-today");
  const userDetailsDiv = document.getElementById("user-details"); // <-- wrapper for name, phone, lineage, etc.

  let timerInterval;
// Determine the upcoming Friday
const thisFriday = nextFriday();
const today = new Date();

// Get last quiz Friday from localStorage
let lastQuizFriday = localStorage.getItem("lastQuizFriday");

// Reset usedLineages if a new Friday has arrived
let usedLineages = new Set();

if (!lastQuizFriday || new Date(lastQuizFriday).getTime() < thisFriday.getTime() - 7*24*60*60*1000) {
    // It's a new week, clear lineage usage
    usedLineages = new Set();
    localStorage.setItem("usedLineages", JSON.stringify([...usedLineages]));
    localStorage.setItem("lastQuizFriday", thisFriday.toISOString());
} else {
    // Load previously used lineages
    usedLineages = new Set(JSON.parse(localStorage.getItem("usedLineages") || "[]"));
}

  function shuffle(array) {
    for (let i = array.length -1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i+1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  function renderQuestions() {
    quizQuestionsDiv.innerHTML = "";
    let shuffled = [...questions];
    shuffle(shuffled);
    shuffled.forEach((q,i) => {
      const div = document.createElement("div");
      div.innerHTML = `
        <label class='block font-semibold text-white mb-1'>${i+1}. ${q.q}</label>
        <input type='text' name='q${i}' required class='border p-2 w-full rounded' data-answer="${q.a}">
      `;
      quizQuestionsDiv.appendChild(div);
    });
  }

  function startTimer(seconds) {
    let timeLeft = seconds;
    attemptTimerDiv.textContent = `Time Remaining: ${formatTime(timeLeft)}`;
    timerInterval = setInterval(() => {
      timeLeft--;
      attemptTimerDiv.textContent = `Time Remaining: ${formatTime(timeLeft)}`;
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        attemptTimerDiv.textContent = "Time's up! Submitting quiz...";
        quizForm.requestSubmit();
      }
    }, 1000);
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2,"0")}`;
  }

  function startCountdown() {
    const now = new Date();
    const quizDay = nextFriday();
    const diffMs = quizDay - now;

    if(diffMs > 0) {
      const diffDays = Math.floor(diffMs / (1000*60*60*24));
      const diffHours = Math.floor((diffMs % (1000*60*60*24)) / (1000*60*60));
      quizCountdown.textContent = `Next Bible Quiz opens in ${diffDays} day(s) and ${diffHours} hour(s).`;
    } else {
      const quizCloseTime = new Date(quizDay.getTime() + quizValidHours * 60 * 60 * 1000);
      if(now < quizCloseTime) {
        quizCountdown.textContent = `Bible Quiz is OPEN today! You have 24 hours to participate.`;
      } else {
        quizCountdown.textContent = "Quiz Closed for this week. See you next Friday!";
        preQuizDiv.style.display = "none";
        quizForm.style.display = "none";
        postQuizMessage.textContent = "Quiz Closed for this week. Check back next Friday!";
      }
    }
  }

  function showVerseOfTheDay() {
    const verse = `"Study to shew thyself approved unto God..." – 2 Timothy 2:15 (KJV)`;
    const meaning = "This verse urges believers to diligently study the Word of God to be approved by Him and live a life pleasing to Him.";
    verseTodayDiv.innerHTML = `<p>${verse}</p><p style="font-size:0.9rem; margin-top:5px;">${meaning}</p>`;
  }

  function toggleFormInputs(disabled) {
    quizForm.querySelectorAll("input, select, button").forEach(el => {
      if(el !== startBtn) el.disabled = disabled;
    });
  }

  startBtn.addEventListener("click", () => {
    preQuizDiv.style.display = "none";
    quizForm.style.display = "block";
    submitBtn.style.display = "inline-block";
    toggleFormInputs(false);
    attemptTimerDiv.textContent = "";

    quizQuestionsDiv.innerHTML = "";
    lineageWarning.style.display = "none";
    postQuizMessage.textContent = "";

    quizQuestionsDiv.style.display = "none";
    submitBtn.disabled = true;

    quizForm.lineage.value = "";
  });

  quizForm.lineage.addEventListener("change", () => {
    const lineage = quizForm.lineage.value.trim();

    if(usedLineages.has(lineage)) {
      lineageWarning.style.display = "block";
      quizQuestionsDiv.style.display = "none";
      submitBtn.disabled = true;
      attemptTimerDiv.textContent = "";
      clearInterval(timerInterval);
      postQuizMessage.textContent = "A participant from this lineage has already submitted.";
    } else if(lineage !== "") {
      lineageWarning.style.display = "none";
      renderQuestions();
      quizQuestionsDiv.style.display = "block";
      submitBtn.disabled = false;
      postQuizMessage.textContent = "";
      startTimer(quizDuration);
    } else {
      lineageWarning.style.display = "none";
      quizQuestionsDiv.style.display = "none";
      submitBtn.disabled = true;
      attemptTimerDiv.textContent = "";
      clearInterval(timerInterval);
      postQuizMessage.textContent = "";
    }
  });

  quizForm.addEventListener("submit", e => {
    e.preventDefault();
    clearInterval(timerInterval);

    const data = new FormData(quizForm);
    const lineage = data.get("lineage").trim();
    const userWhatsapp = data.get("userWhatsapp").trim();

    if(usedLineages.has(lineage)) {
      alert("A participant from this lineage has already submitted.");
      return;
    }

    let score = 0;
    questions.forEach((q,i) => {
      const ans = data.get(`q${i}`)?.trim().toLowerCase();
      if(ans === q.a.toLowerCase()) score++;
    });

    usedLineages.add(lineage);
    localStorage.setItem("usedLineages", JSON.stringify([...usedLineages]));

    const adminSummary = 
      `Bible Quiz Submission (${new Date().toLocaleDateString()})\n` +
      `Name: ${data.get("name")}\n` +
      `Phone: ${data.get("phone")}\n` +
      `Lineage: ${lineage}\n` +
      `Fellowship Leader: ${data.get("leader")}\n` +
      `Leader Contact: ${data.get("leaderContact")}\n` +
      `Score: ${score}/10`;

    let userQuizSummary = `Your Bible Quiz Results:\nScore: ${score}/10\n\nQuestions & Your Answers:\n`;
    questions.forEach((q,i) => {
      const userAns = data.get(`q${i}`) || "[No Answer]";
      userQuizSummary += `${i+1}. ${q.q}\nYour answer: ${userAns}\nCorrect answer: ${q.a}\n\n`;
    });

    const adminURL = `https://wa.me/${adminWhatsappNumber}?text=${encodeURIComponent(adminSummary)}`;
    window.open(adminURL, '_blank');

    const cleanUserWhatsapp = userWhatsapp.replace(/\D/g, '');
    const userURL = `https://wa.me/${cleanUserWhatsapp}?text=${encodeURIComponent(userQuizSummary)}`;
    window.open(userURL, '_blank');

    toggleFormInputs(true);
    submitBtn.style.display = "none";
    
    // Hide user details and questions after submit
    userDetailsDiv.style.display = "none";
    quizQuestionsDiv.style.display = "none";

    attemptTimerDiv.textContent = "Thank you for participating! Results sent to your WhatsApp.";
    postQuizMessage.textContent = "Submission sent! Winners will be rewarded.";
  });

  window.onload = () => {
  const today = new Date();
  const day = today.getDay(); // 0=Sunday, 5=Friday

  startCountdown();
  showVerseOfTheDay();

  // Disable Start Quiz button if not Friday
  if (day !== 5) {
    startBtn.disabled = true;
    startBtn.title = "Quiz only opens on Friday";
  } else {
    // It's Friday, but check if quiz is still within valid hours
    const quizOpen = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 0, 0, 0);
    const quizClose = new Date(quizOpen.getTime() + quizValidHours * 60 * 60 * 1000);

    if (today >= quizOpen && today <= quizClose) {
      startBtn.disabled = false;
      startBtn.title = "";
    } else {
      startBtn.disabled = true;
      startBtn.title = "Quiz closed for today";
    }
  }
};

/*projects*/
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("project-slider");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const categoryBtns = document.querySelectorAll("[data-category]");

  const projects = {
    ongoing: [
      { title: "Church Building Renovation", desc: "Renovating the main hall with new seats and sound system.", img: "gloryb.jpg" },
      { title: "Community Outreach", desc: "Weekly evangelism and charity support.", img: "mir.jpg" }
    ],
    upcoming: [
      { title: "Youth Camp", desc: "Organizing a spiritual camp for the youth.", img: "gloryb.jpg" },
      { title: "Bible Study Series", desc: "Launching a new weekly Bible study program.", img: "mir.jpg" }
    ],
    completed: [
      { title: "Health Drive", desc: "Completed medical camp for the community.", img: "stud.png" },
      { title: "Fundraiser", desc: "Successfully raised funds for church library.", img: "2.jpg" }
    ]
  };

  let currentCategory = "ongoing";
  let currentIndex = 0;
  let startX = 0;
  let isDragging = false;

  function renderProjects(category) {
    slider.innerHTML = "";
    projects[category].forEach(p => {
      const card = document.createElement("div");
      card.className = "project-card";
      card.innerHTML = `
        <div class="card">
          <img src="${p.img}" class="card-img-top" alt="${p.title}">
          <div class="card-body">
            <h5 class="card-title">${p.title}</h5>
            <p class="card-text">${p.desc}</p>
          </div>
        </div>
      `;
      slider.appendChild(card);
    });
    currentIndex = 0;
    updateSlider();
  }

  function updateSlider() {
    slider.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  // Buttons
  btnPrev.addEventListener("click", () => {
    if (currentIndex > 0) currentIndex--;
    updateSlider();
  });

  btnNext.addEventListener("click", () => {
    if (currentIndex < projects[currentCategory].length - 1) currentIndex++;
    updateSlider();
  });

  // Category Buttons
  categoryBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      categoryBtns.forEach(b => b.classList.remove("active", "btn-success"));
      categoryBtns.forEach(b => b.classList.add("btn-outline-success"));
      btn.classList.add("active", "btn-success");
      btn.classList.remove("btn-outline-success");
      currentCategory = btn.dataset.category;
      renderProjects(currentCategory);
    });
  });

  // ✅ Touch Swipe Events
  slider.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
    isDragging = true;
  });

  slider.addEventListener("touchmove", e => {
    if (!isDragging) return;
    const x = e.touches[0].clientX;
    const diff = startX - x;
    // optional: you can show slight dragging effect if desired
  });

  slider.addEventListener("touchend", e => {
    if (!isDragging) return;
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    if (diff > 50 && currentIndex < projects[currentCategory].length - 1) {
      currentIndex++; // swipe left → next
    } else if (diff < -50 && currentIndex > 0) {
      currentIndex--; // swipe right → previous
    }
    updateSlider();
    isDragging = false;
  });

  // Initial load
  renderProjects(currentCategory);
});

/*support growth*/
  let amount = 0;

  function selectAmount(val) {
    amount = val;
    document.getElementById("selectedAmount").textContent = "UGX " + val.toLocaleString();
    document.getElementById("proceedBtn").disabled = false;
    document.getElementById("customAmount").value = "";
  }

  function selectCustomAmount() {
    const customVal = parseInt(document.getElementById("customAmount").value);
    if (!isNaN(customVal) && customVal > 0) {
      amount = customVal;
      document.getElementById("selectedAmount").textContent = "UGX " + customVal.toLocaleString();
      document.getElementById("proceedBtn").disabled = false;
    } else {
      document.getElementById("selectedAmount").textContent = "Invalid amount";
      document.getElementById("proceedBtn").disabled = true;
    }
  }

  function proceedToPayment() {
    if (amount <= 0) {
      alert("Please select a valid amount.");
      return;
    }

    // Sample Pesapal redirect (replace with your real integration)
    const redirectURL = `https://yourpesapalpaymenturl.com/pay?amount=${amount}`;
    window.location.href = redirectURL;
  }

  /*calendar*/
  const enrollments = {
    "2025-08-10": [
      { className: "Encounter Class", info: "New intake starting at 9AM" },
      { className: "Transformation Class", info: "Enrollment open all day" }
    ],
    "2025-08-15": [
      { className: "Discipleship Class", info: "Physical session enrollment" }
    ],
    "2025-08-20": [
      { className: "Membership Class", info: "Online enrollment available" }
    ],
    "2025-08-23": [
      { className: "Shepherd Class", info: "Enrollment deadline" }
    ]
  };

  const calendarMonthYear = document.getElementById('calendarMonthYear');
  const calendarBody = document.getElementById('calendarBody');
  const prevMonthBtn = document.getElementById('prevMonthBtn');
  const nextMonthBtn = document.getElementById('nextMonthBtn');
  const enrollmentModal = new bootstrap.Modal(document.getElementById('enrollmentModal'));
  const modalDateElem = document.getElementById('modalDate');
  const enrollmentDetails = document.getElementById('enrollmentDetails');

  let currentDate = new Date();

  function renderCalendar(date) {
  const year = date.getFullYear();
  const month = date.getMonth();

  calendarMonthYear.textContent = date.toLocaleString('default', { month: 'long', year: 'numeric' });

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDay = firstDay.getDay();
  const totalDays = lastDay.getDate();

  const today = new Date();             // Get today's date
  today.setHours(0, 0, 0, 0);           // Remove time portion

  calendarBody.innerHTML = '';
  let row = document.createElement('tr');
  let dayCount = 0;

  for (let i = 0; i < startDay; i++) {
    row.appendChild(document.createElement('td'));
    dayCount++;
  }

  for (let day = 1; day <= totalDays; day++) {
    const cell = document.createElement('td');
    const fullDate = new Date(year, month, day);
    const isoDate = fullDate.toISOString().split('T')[0];

    cell.textContent = day;
    cell.style.cursor = 'default';

    const isToday = fullDate.getTime() === today.getTime();
    if (isToday) {
      cell.classList.add('bg-primary', 'text-white'); // Highlight style
    }

    if (enrollments[isoDate]) {
      cell.classList.add('table-primary', 'fw-bold', 'enroll-date');
      cell.style.cursor = 'pointer';
      cell.title = enrollments[isoDate].map(e => `${e.className}: ${e.info}`).join('\n');
      cell.addEventListener('click', () => showEnrollmentDetails(isoDate));
    }

    row.appendChild(cell);
    dayCount++;

    if (dayCount % 7 === 0 || day === totalDays) {
      while (dayCount % 7 !== 0) {
        row.appendChild(document.createElement('td'));
        dayCount++;
      }
      calendarBody.appendChild(row);
      row = document.createElement('tr');
    }
  }
}

  function showEnrollmentDetails(dateStr) {
    modalDateElem.textContent = new Date(dateStr).toLocaleDateString();
    const classes = enrollments[dateStr];

    if (!classes) {
      enrollmentDetails.innerHTML = '<p>No enrollments for this day.</p>';
    } else {
      enrollmentDetails.innerHTML = classes.map(c =>
        `<div><strong>${c.className}</strong><p>${c.info}</p></div>`
      ).join('<hr>');
    }

    enrollmentModal.show();
  }

  prevMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar(currentDate);
  });

  nextMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar(currentDate);
  });

  renderCalendar(currentDate);

  /*share link*/
  function copyLink() {
    const url = "https://yourchurchsite.com";
    navigator.clipboard.writeText(url).then(() => {
      document.getElementById("copyStatus").style.display = "block";
      setTimeout(() => {
        document.getElementById("copyStatus").style.display = "none";
      }, 3000);
    });
  }

  /*bottom navigation*/
  const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.bottom-nav a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop - sectionHeight / 3) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

/*announcement, encounter form, load video*/
function speakText() {
    const text = document.getElementById('announcement-text').innerText;
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
  }

  function showEncounterForm() {
    document.getElementById('encounter-form').style.display = 'block';
  }

  function sendToWhatsApp() {
    const name = document.getElementById('name').value;
    const lineage = document.getElementById('lineage').value;
    const reason = document.getElementById('reason').value;
    const phone = document.getElementById('phone').value;
    const whatsapp = document.getElementById('whatsapp').value;
    const message = `I want to join Encounter Class.\nName: ${name}\nLineage: ${lineage}\nReason: ${reason}\nPhone: ${phone}\nWhatsApp: ${whatsapp}`;
    const encodedMsg = encodeURIComponent(message);
    window.open(`https://wa.me/256XXXXXXXXX?text=${encodedMsg}`);
    return false;
  }

  function loadVideo(src) {
    document.getElementById('main-video').src = src;
  }

  /*end of script.js */


