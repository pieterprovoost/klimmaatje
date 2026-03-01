(function () {
  'use strict';

  const DB_NAME = 'KlimmaatjeDB';
  const DB_VERSION = 1;
  const STORE_WORKOUTS = 'workouts';
  const STORE_REST_DAYS = 'restDays';

  // Exercises with progressions and variations – ordered by category for the Log dropdown
  const EXERCISES = [
    // —— Pushing (antagonist balance, shoulder health) ——
    {
      id: 'pushups_knee',
      name: 'Push-ups (knee)',
      emoji: '💪',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 10,
      target: '3 × 10 reps',
      description: 'Start on hands and knees with hands under your shoulders and knees under your hips. Walk your hands forward so your body is straight from head to knees (knees stay on the floor). Lower your chest toward the floor by bending your elbows (about 45° out from your body), then push back up to the start. Keep your core tight so your back doesn’t sag. Breathe out as you push up.',
      category: 'push',
    },
    {
      id: 'pushups_standard',
      name: 'Push-ups (standard)',
      emoji: '💪',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 10,
      target: '3 × 8–12 reps',
      description: 'Start in a plank: hands under your shoulders, feet together or hip-width apart, body in one straight line from head to heels. Lower your chest toward the floor by bending your elbows (they can point slightly back or out to the sides). Go down until your chest is close to the floor, then push back up to full arm extension. Don’t let your hips sag or stick up in the air; keep your core braced the whole time. Breathe out on the push up.',
      category: 'push',
    },
    {
      id: 'pushups_incline',
      name: 'Push-ups (incline)',
      emoji: '💪',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 12,
      target: '3 × 10–15 reps',
      description: 'Put your hands on something stable (table, bench, box) with your feet on the floor. Your body should be in a straight line at an angle (the higher the surface, the easier). Hands under or slightly wider than shoulders. Lower your chest toward the surface by bending your elbows, then push back up. Keep your core tight and don’t let your lower back sag. Use a lower surface when you’re ready to make it harder.',
      category: 'push',
    },
    {
      id: 'pushups_decline',
      name: 'Push-ups (decline)',
      emoji: '💪',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 8,
      target: '3 × 6–10 reps',
      description: 'Feet on a box, bench or step; hands on the floor under your shoulders. Your body is in a straight line with your head lower than your feet. Lower your chest toward the floor (you may not touch it) by bending your elbows, then push back up. Keep your core tight and avoid letting your hips drop. This version loads your shoulders and upper chest more than a flat push-up.',
      category: 'push',
    },
    {
      id: 'pike_pushup',
      name: 'Pike push-up',
      emoji: '🔺',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 8,
      target: '3 × 6–10 reps',
      description: 'Start in a downward-dog shape: hands and feet on the floor, hips high so your body forms an upside-down V. Hands about shoulder-width apart. Bend your elbows and lower the top of your head toward the floor between your hands (or as far as you can), then push back up to the pike position. Keep your hips high throughout; don’t let them sink into a plank. Great for shoulder strength used in lock-offs on the wall.',
      category: 'push',
    },
    // —— Core (essential for tension and footwork) ——
    {
      id: 'plank_forearm',
      name: 'Plank (forearm)',
      emoji: '🪵',
      unit: 'seconds',
      defaultSets: 3,
      defaultReps: 30,
      target: '3 × 30–45 sec',
      description: 'Lie face down, then prop yourself on your forearms (elbows under your shoulders) and toes. Lift your body off the floor so you form one straight line from head to heels. Squeeze your glutes and brace your core so your hips don’t sag toward the floor or stick up. Look at the floor to keep your neck neutral. Breathe steadily and hold. Stop if your lower back starts to ache.',
      category: 'core',
    },
    {
      id: 'plank_side_L',
      name: 'Side plank (left)',
      emoji: '↔️',
      unit: 'seconds',
      defaultSets: 2,
      defaultReps: 20,
      target: '2 × 20–30 sec',
      description: 'Lie on your left side. Prop yourself on your left forearm (elbow under your shoulder) and stack your feet (or put the right foot in front for balance). Lift your hips off the floor so your body forms a straight line from head to feet. Push through the left shoulder and keep your core tight so your hips don’t drop. Your right arm can rest on your side or point toward the ceiling. Hold, then repeat on the other side on another day.',
      category: 'core',
    },
    {
      id: 'plank_side_R',
      name: 'Side plank (right)',
      emoji: '↔️',
      unit: 'seconds',
      defaultSets: 2,
      defaultReps: 20,
      target: '2 × 20–30 sec',
      description: 'Same as side plank left, but on your right side: right forearm and stacked feet (or left foot in front). Lift your hips so your body is a straight line. Brace your core and don’t let your hips sag. Hold. Doing both sides keeps your core balanced for climbing.',
      category: 'core',
    },
    {
      id: 'dead_bug',
      name: 'Dead bug',
      emoji: '🐛',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 8,
      target: '3 × 8/side',
      description: 'Lie on your back. Press your lower back into the floor and hold it there for the whole exercise. Raise your arms toward the ceiling and lift your legs with knees bent 90° (shins parallel to the floor). Slowly extend your right arm overhead and your left leg toward the floor (straighten the leg but don’t touch the floor if that makes your back arch). Return and repeat with the left arm and right leg. Move slowly and breathe; keep your core tight so your back stays flat.',
      category: 'core',
    },
    {
      id: 'hollow_body',
      name: 'Hollow body hold',
      emoji: '🥚',
      unit: 'seconds',
      defaultSets: 3,
      defaultReps: 20,
      target: '3 × 20–30 sec',
      description: 'Lie on your back. Press your lower back into the floor and keep it there. Lift your head and shoulders off the floor and reach your arms forward (or along your body). Lift your legs off the floor a few inches (knees can be slightly bent if needed). You should feel your abs working to keep your back flat and everything off the ground. This “hollow” shape is the same tension you use when keeping your feet on the wall while climbing. Breathe and hold.',
      category: 'core',
    },
    {
      id: 'hollow_rock',
      name: 'Hollow body rock',
      emoji: '🥚',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 10,
      target: '3 × 8–12',
      description: 'Get into the hollow body hold: on your back, lower back pressed down, head and legs off the floor, arms forward. From there, rock your body forward (shoulders come up a bit more) and then back (hips and legs rock up), like a rocking chair. Stay in the hollow shape the whole time; don’t let your back arch. Control the movement with your core. Builds the same tension you need for dynamic moves on the wall.',
      category: 'core',
    },
    {
      id: 'bird_dog',
      name: 'Bird dog',
      emoji: '🐕',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 8,
      target: '3 × 8/side',
      description: 'Start on all fours (hands under shoulders, knees under hips). Keep your back flat and core braced. At the same time, extend your right arm forward and your left leg backward until both are straight and in line with your body. Hold for 2–3 seconds, then return to all fours. Repeat with the left arm and right leg. Move slowly; avoid letting your back sag or twist. This trains spinal stability and coordination.',
      category: 'core',
    },
    {
      id: 'leg_raise_bent',
      name: 'Leg raise (bent knee)',
      emoji: '🦵',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 10,
      target: '3 × 10',
      description: 'Lie on your back. Press your lower back into the floor and keep it there. With knees bent to about 90°, lift your feet off the floor so your shins are parallel to the floor. Slowly lower your feet toward the floor (tap your heels if you can without arching your back), then lift them back to the start. If your back arches when you lower, don’t go as low. When this is easy, try straightening your legs a bit or doing more reps.',
      category: 'core',
    },
    // —— Finger & grip ——
    {
      id: 'finger_ring',
      name: 'Finger strength ring',
      emoji: '💍',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 15,
      target: '3 × 15 per hand',
      description: 'Hold a finger strengthener ring (or stress ball) in one hand. Squeeze it as hard as you can for 1–2 seconds, then fully release. That’s one rep. Do all reps for one hand, then switch. Use a resistance that lets you finish the set without pain in your fingers or joints. This strengthens the muscles that close your fingers, which helps your grip on the wall, and is safe for beginners because you’re not loading your tendons heavily.',
      category: 'finger',
    },
    {
      id: 'finger_curl',
      name: 'Finger curls',
      emoji: '✊',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 12,
      target: '3 × 10–15',
      description: 'Sit or stand holding a light dumbbell (or a band) in one hand, palm up, forearm resting on your thigh or a bench. Start with fingers extended. Curl your fingers to close your fist around the weight, then slowly open them back to the start. Control the movement; don’t let the weight drop. Do all reps on one hand, then switch. Use a weight that feels light—finger tendons adapt slowly. If you feel pain in the palm or fingers, use less resistance or skip this until you’ve built a base with the ring.',
      category: 'finger',
    },
    {
      id: 'dead_hang_open',
      name: 'Dead hang (open hand)',
      emoji: '🦇',
      unit: 'seconds',
      defaultSets: 3,
      defaultReps: 20,
      target: '3 × 20–30 sec',
      description: 'Find a bar (or sturdy edge) you can hang from with your feet off the ground. Grip the bar with an open hand (all fingers over the bar, no crimping). Hang with arms straight and shoulders relaxed but stable—don’t shrug up to your ears. Engage your shoulder blades slightly (pull them down and back) so your shoulders don’t get yanked. Hold for the target time, then step down. Come off before your grip completely fails; rest between sets. Builds grip and shoulder stability for climbing.',
      category: 'finger',
    },
    {
      id: 'dead_hang_half_crimp',
      name: 'Dead hang (half crimp)',
      emoji: '🦇',
      unit: 'seconds',
      defaultSets: 3,
      defaultReps: 10,
      target: '3 × 10–15 sec',
      description: 'Hang from a bar or edge with a half-crimp grip: fingers over the bar with the first knuckle (where finger meets palm) bent to about 90°. Don’t curl the fingertips under like a full crimp. Arms straight, shoulders engaged. This puts more load on your finger tendons than an open hand, so only add it after 2–3 months of consistent open-hand hangs and if you have no finger pain. Use a big edge or bar at first; progress to smaller edges slowly.',
      category: 'finger',
    },
    {
      id: 'scapular_hang',
      name: 'Scapular pull (hang bar)',
      emoji: '📐',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 10,
      target: '3 × 8–12',
      description: 'Hang from a bar with both hands, arms straight. Without bending your elbows, pull your shoulder blades down and back (as if you’re trying to put them in your back pockets). You’ll feel your upper back and shoulders work and your chest lift slightly. Hold for a second, then slowly let your shoulders rise back to the start. That’s one rep. This teaches you to engage your shoulders on the wall instead of hanging loose, which protects your shoulders and improves control.',
      category: 'finger',
    },
    // —— Pulling (climbing-specific) ——
    {
      id: 'inverted_row',
      name: 'Inverted row (feet on floor)',
      emoji: '🚣',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 10,
      target: '3 × 8–12',
      description: 'Set a bar (or use a sturdy table) at hip height or lower. Lie underneath it and grip the bar with both hands, arms straight. Your body should be straight from head to heels, feet flat on the floor. Pull your chest up to the bar by bending your elbows and squeezing your shoulder blades together. Lower with control. The more vertical your body (feet further under the bar), the easier; walk your feet forward to make it harder. Keep your core tight so your body doesn’t sag.',
      category: 'pull',
    },
    {
      id: 'inverted_row_elevated',
      name: 'Inverted row (feet elevated)',
      emoji: '🚣',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 8,
      target: '3 × 6–10',
      description: 'Same as inverted row, but put your feet on a box, bench or step so your body is more horizontal. Grip the bar, keep your body straight (don’t let your hips sag), and pull your chest to the bar. This is harder because more of your weight is supported by your arms. Lower with control. If it’s too hard, use a higher foot support or put your feet on the floor.',
      category: 'pull',
    },
    {
      id: 'australian_pullup',
      name: 'Australian pull-up',
      emoji: '🇦🇺',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 10,
      target: '3 × 8–12',
      description: 'You need a low bar (or TRX/rings) that you can reach when lying underneath it. Lie under the bar and grip it with both hands, arms straight. Heels on the floor, body straight from head to heels. Pull your chest up to the bar by bending your elbows and driving them back. Squeeze your shoulder blades at the top, then lower with control. The closer your body is to horizontal, the harder; adjust by moving your feet forward or back. Great first pulling exercise for climbing.',
      category: 'pull',
    },
    {
      id: 'pullup_negative',
      name: 'Pull-up negative',
      emoji: '⬇️',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 4,
      target: '3 × 3–5 (slow lower)',
      description: 'Use a box or jump to get your chin above the bar. Grip the bar and support yourself at the top. Slowly lower yourself by straightening your arms—aim for 4–6 seconds to get to a dead hang. Don’t drop; control the whole way down. Step or jump back up and repeat. This builds the strength you need for a full pull-up without requiring you to pull up yet. Do these on a bar you can safely step down from.',
      category: 'pull',
    },
    {
      id: 'pullup_assisted',
      name: 'Pull-up (band assisted)',
      emoji: '⬆️',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 6,
      target: '3 × 5–8',
      description: 'Loop a resistance band over the bar and put one or both feet (or knees) in it. Hang with arms straight, then pull yourself up until your chin is over the bar. Lower with control. The band reduces how much of your bodyweight you lift. Use a stronger band to make it easier, a lighter band to make it harder. As you get stronger, switch to a lighter band or try unassisted pull-ups.',
      category: 'pull',
    },
    // —— Antagonist / prehab ——
    {
      id: 'shoulder_YTW',
      name: 'YTW (band or light)',
      emoji: '✈️',
      unit: 'reps',
      defaultSets: 2,
      defaultReps: 8,
      target: '2 × 8 each letter',
      description: 'Do this with a resistance band or very light weights (1–2 kg). Bent over slightly or lying face-down on a bench. Y: raise your arms in a Y shape (about 30° in front of you), thumbs up, squeeze shoulder blades. T: arms out to the sides in a T, thumbs up, squeeze. W: bend your elbows so your hands are near your shoulders, pull elbows back to make a W, squeeze. Lower with control each time. Climbing pulls your shoulders forward; this works the opposite muscles to keep your shoulders healthy.',
      category: 'prehab',
    },
    {
      id: 'wrist_curl',
      name: 'Wrist curl',
      emoji: '🖐️',
      unit: 'reps',
      defaultSets: 2,
      defaultReps: 15,
      target: '2 × 12–15',
      description: 'Sit with one forearm resting on your thigh or a bench, palm facing up. Hold a light weight (or a can). Let your wrist hang off the edge. Curl your wrist up by closing your hand toward your forearm, then lower with control. Do all reps, then switch arms. This strengthens the underside of your forearm and balances all the gripping you do in climbing, which can help prevent elbow issues.',
      category: 'prehab',
    },
    {
      id: 'wrist_reverse',
      name: 'Reverse wrist curl',
      emoji: '🖐️',
      unit: 'reps',
      defaultSets: 2,
      defaultReps: 12,
      target: '2 × 10–15',
      description: 'Same setup as wrist curl, but palm facing down. Rest your forearm on your thigh or a bench with your hand hanging off the edge. Hold a light weight. Extend your wrist upward (back of hand toward ceiling), then lower with control. Do all reps, then switch arms. This works the top of the forearm and balances the wrist curl and gripping, which helps protect your elbows.',
      category: 'prehab',
    },
    {
      id: 'face_pull_band',
      name: 'Face pull (band)',
      emoji: '🎭',
      unit: 'reps',
      defaultSets: 3,
      defaultReps: 15,
      target: '3 × 12–15',
      description: 'Anchor a resistance band at chest height (door, pole, or rack). Hold the band with both hands and step back until there’s tension. Start with arms extended. Pull the band toward your face, spreading your elbows out to the sides (like you’re opening a curtain). Squeeze your shoulder blades together at the end; your hands should end up near your ears. Return with control. This targets your rear shoulders and upper back and counters the rounded-shoulder posture from climbing.',
      category: 'prehab',
    },
  ];

  // Daily schedule: every day has exercises; lighter days = fewer or lower-intensity (prehab/core only)
  // Sun 0, Mon 1, Tue 2, Wed 3, Thu 4, Fri 5, Sat 6
  const SCHEDULE_BY_DAY = [
    [ 'shoulder_YTW', 'wrist_curl', 'wrist_reverse' ],                                                                 // 0 Sun – light prehab
    [ 'pushups_standard', 'plank_forearm', 'finger_ring', 'hollow_body', 'shoulder_YTW' ],                              // 1 Mon – full
    [ 'plank_forearm', 'dead_bug', 'face_pull_band' ],                                                               // 2 Tue – light core + prehab
    [ 'dead_hang_open', 'inverted_row', 'plank_side_L', 'plank_side_R', 'finger_ring', 'dead_bug' ],                   // 3 Wed – full
    [ 'hollow_body', 'bird_dog', 'finger_ring' ],                                                                    // 4 Thu – light
    [ 'scapular_hang', 'pushups_standard', 'hollow_body', 'finger_curl', 'bird_dog', 'face_pull_band' ],              // 5 Fri – full
    [ 'scapular_hang', 'plank_side_L', 'plank_side_R', 'shoulder_YTW' ],                                            // 6 Sat – light
  ];

  let db = null;

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onerror = () => reject(req.error);
      req.onsuccess = () => {
        db = req.result;
        resolve(db);
      };
      req.onupgradeneeded = (e) => {
        const database = e.target.result;
        if (!database.objectStoreNames.contains(STORE_WORKOUTS)) {
          const ws = database.createObjectStore(STORE_WORKOUTS, { keyPath: 'id', autoIncrement: true });
          ws.createIndex('date', 'date', { unique: false });
          ws.createIndex('exerciseId', 'exerciseId', { unique: false });
        }
        if (!database.objectStoreNames.contains(STORE_REST_DAYS)) {
          database.createObjectStore(STORE_REST_DAYS, { keyPath: 'date' });
        }
      };
    });
  }

  function getTodayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function getDayOfWeek() {
    return new Date().getDay();
  }

  function getWeekLabel() {
    const start = new Date(new Date().getFullYear(), 0, 1);
    const now = new Date();
    const diff = Math.floor((now - start) / (7 * 24 * 60 * 60 * 1000));
    return 'Week ' + (diff + 1);
  }

  function addWorkout(entry) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_WORKOUTS, 'readwrite');
      const store = tx.objectStore(STORE_WORKOUTS);
      const record = {
        date: getTodayKey(),
        exerciseId: entry.exerciseId,
        sets: entry.sets,
        reps: entry.reps,
        notes: entry.notes || '',
        createdAt: Date.now(),
      };
      const req = store.add(record);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function getWorkoutsByDate(date) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_WORKOUTS, 'readonly');
      const store = tx.objectStore(STORE_WORKOUTS);
      const index = store.index('date');
      const req = index.getAll(date);
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  function getAllWorkouts(limit = 100) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_WORKOUTS, 'readonly');
      const store = tx.objectStore(STORE_WORKOUTS);
      const req = store.getAll();
      req.onsuccess = () => {
        const all = (req.result || []).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        resolve(all.slice(0, limit));
      };
      req.onerror = () => reject(req.error);
    });
  }

  function setRestDay(date) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_REST_DAYS, 'readwrite');
      const store = tx.objectStore(STORE_REST_DAYS);
      store.put({ date, createdAt: Date.now() });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  function getRestDay(date) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_REST_DAYS, 'readonly');
      const store = tx.objectStore(STORE_REST_DAYS);
      const req = store.get(date);
      req.onsuccess = () => resolve(req.result != null);
      req.onerror = () => reject(req.error);
    });
  }

  function clearAllHistory() {
    return new Promise((resolve, reject) => {
      const tx = db.transaction([STORE_WORKOUTS, STORE_REST_DAYS], 'readwrite');
      tx.objectStore(STORE_WORKOUTS).clear();
      tx.objectStore(STORE_REST_DAYS).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  function getExercise(id) {
    return EXERCISES.find((e) => e.id === id) || null;
  }

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function renderSchedule() {
    const today = getTodayKey();
    const dayIndex = getDayOfWeek();
    const dayNameEl = document.getElementById('dayName');
    const weekLabelEl = document.getElementById('weekLabel');
    const listEl = document.getElementById('scheduleList');
    const restBtn = document.getElementById('markRestDay');

    dayNameEl.textContent = dayNames[dayIndex];
    weekLabelEl.textContent = getWeekLabel();

    Promise.all([getWorkoutsByDate(today), getRestDay(today)]).then(([workouts, isRestDay]) => {
      const completedIds = new Set(workouts.map((w) => w.exerciseId));
      const exerciseIds = SCHEDULE_BY_DAY[dayIndex] || [];

      if (isRestDay) {
        listEl.innerHTML = '<li class="rest-day-message">Rest day – recovery is part of training. 🌿</li>';
        restBtn.style.display = 'none';
        return;
      }

      restBtn.style.display = 'block';
      listEl.innerHTML = exerciseIds
        .map((id) => {
          const ex = getExercise(id);
          if (!ex) return '';
          const done = completedIds.has(id);
          const desc = (ex.description || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          return (
            '<li class="exercise-card' +
            (done ? ' done' : '') +
            '" data-exercise-id="' +
            ex.id +
            '">' +
            '<span class="exercise-emoji">' +
            ex.emoji +
            '</span>' +
            '<div class="exercise-info">' +
            '<p class="exercise-name">' +
            ex.name +
            '</p>' +
            '<p class="exercise-target">' +
            ex.target +
            '</p>' +
            '<p class="exercise-description">' +
            desc +
            '</p>' +
            '</div>' +
            (done ? '<span class="exercise-done-badge">Done ✓</span>' : '') +
            '</li>'
          );
        })
        .join('');

      listEl.querySelectorAll('.exercise-card').forEach((card) => {
        if (card.classList.contains('done')) return;
        card.addEventListener('click', () => openLogForExercise(card.dataset.exerciseId));
      });
    });
  }

  function openLogForExercise(exerciseId) {
    document.querySelector('.tab[data-tab="log"]').click();
    const select = document.getElementById('logExercise');
    select.value = exerciseId;
    const ex = getExercise(exerciseId);
    if (ex) {
      document.getElementById('logSets').value = ex.defaultSets;
      document.getElementById('logReps').value = ex.defaultReps;
      document.getElementById('logReps').placeholder = ex.unit === 'seconds' ? 'e.g. 30' : 'e.g. 10';
    }
  }

  const CATEGORY_LABELS = {
    push: 'Pushing',
    core: 'Core',
    finger: 'Finger & grip',
    pull: 'Pulling',
    prehab: 'Antagonist / prehab',
  };

  function renderLogForm() {
    const select = document.getElementById('logExercise');
    const byCategory = {};
    EXERCISES.forEach((e) => {
      const cat = e.category || 'other';
      if (!byCategory[cat]) byCategory[cat] = [];
      byCategory[cat].push(e);
    });
    const order = ['push', 'pull', 'core', 'finger', 'prehab'];
    let html = '';
    order.forEach((cat) => {
      if (!byCategory[cat]) return;
      html += '<optgroup label="' + (CATEGORY_LABELS[cat] || cat) + '">';
      byCategory[cat].forEach((e) => {
        html += '<option value="' + e.id + '">' + e.name + '</option>';
      });
      html += '</optgroup>';
    });
    select.innerHTML = html;
  }

  function renderProgress() {
    const statsEl = document.getElementById('statsCards');
    const historyEl = document.getElementById('historyList');

    getAllWorkouts(50).then((workouts) => {
      const byExercise = {};
      let totalSessions = 0;
      const seenDates = new Set();
      workouts.forEach((w) => {
        if (!seenDates.has(w.date)) {
          seenDates.add(w.date);
          totalSessions++;
        }
        byExercise[w.exerciseId] = (byExercise[w.exerciseId] || 0) + 1;
      });

      const topExercises = Object.entries(byExercise)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 2);

      statsEl.innerHTML =
        '<div class="stat-card"><p class="stat-value">' +
        totalSessions +
        '</p><p class="stat-label">Training days</p></div>' +
        '<div class="stat-card"><p class="stat-value">' +
        workouts.length +
        '</p><p class="stat-label">Logged exercises</p></div>';

      if (workouts.length === 0) {
        historyEl.innerHTML = '<li class="empty-state"><p>No workouts yet.</p><p>Log your first one on the Log tab!</p></li>';
        return;
      }

      historyEl.innerHTML = workouts
        .slice(0, 30)
        .map((w) => {
          const ex = getExercise(w.exerciseId);
          const name = ex ? ex.name : w.exerciseId;
          const detail = ex && ex.unit === 'seconds' ? w.sets + '×' + w.reps + ' sec' : w.sets + '×' + w.reps + ' reps';
          return (
            '<li class="history-item">' +
            '<div><span class="history-exercise">' +
            name +
            '</span><span class="history-detail"> ' +
            detail +
            '</span></div>' +
            '<span class="history-date">' +
            w.date +
            '</span>' +
            '</li>'
          );
        })
        .join('');
    });
  }

  function setupTabs() {
    document.querySelectorAll('.tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
        document.querySelectorAll('.panel').forEach((p) => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(target).classList.add('active');
        if (target === 'schedule') renderSchedule();
        if (target === 'progress') renderProgress();
      });
    });
  }

  function setupLogForm() {
    document.getElementById('logForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const exerciseId = document.getElementById('logExercise').value;
      const sets = parseInt(document.getElementById('logSets').value, 10);
      const reps = parseInt(document.getElementById('logReps').value, 10);
      const notes = document.getElementById('logNotes').value.trim();
      if (!exerciseId || !sets || !reps) return;
      addWorkout({ exerciseId, sets, reps, notes })
        .then(() => {
          document.getElementById('logForm').reset();
          document.getElementById('logSets').value = 3;
          renderSchedule();
          renderProgress();
          document.querySelector('.tab[data-tab="schedule"]').click();
        })
        .catch(console.error);
    });
  }

  function setupRestDay() {
    document.getElementById('markRestDay').addEventListener('click', () => {
      setRestDay(getTodayKey()).then(() => renderSchedule()).catch(console.error);
    });
  }

  function setupClearHistory() {
    document.getElementById('clearHistory').addEventListener('click', () => {
      if (!confirm('Clear all workout and rest-day history? This cannot be undone.')) return;
      clearAllHistory().then(() => {
        renderSchedule();
        renderProgress();
      }).catch(console.error);
    });
  }

  function init() {
    openDB()
      .then(() => {
        renderLogForm();
        renderSchedule();
        renderProgress();
        setupTabs();
        setupLogForm();
        setupRestDay();
        setupClearHistory();
      })
      .catch(console.error);
  }

  init();
})();
