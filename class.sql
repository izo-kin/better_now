CREATE TABLE class_registrations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  className VARCHAR(100),
  fullName VARCHAR(100),
  lineage VARCHAR(100),
  reason TEXT,
  phone VARCHAR(20),
  whatsapp VARCHAR(20),
  mode VARCHAR(20),
  stoppedClass VARCHAR(100),
  timePassed VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE teachers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL, -- hashed password
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- === CLASSES & TOPICS STRUCTURE ===

CREATE TABLE IF NOT EXISTS classes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,   -- e.g. 'Encounter', 'Transformation'
  level INT NOT NULL DEFAULT 1,
  is_registration_required TINYINT(1) NOT NULL DEFAULT 0, -- Encounter/Discipleship => 1
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS topics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  class_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  order_index INT NOT NULL,             -- sequential unlocking
  pdf_url VARCHAR(500) DEFAULT NULL,
  audio_url VARCHAR(500) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_class_order (class_id, order_index),
  FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

-- === ENROLLMENT KEYS + WHO USED WHICH KEY ===

-- Your original table (updated earlier); adding UNIQUE on enrolKey & className pair
CREATE TABLE IF NOT EXISTS enrollment_keys (
  id INT AUTO_INCREMENT PRIMARY KEY,
  className VARCHAR(100) NOT NULL,
  enrolKey VARCHAR(50) NOT NULL,
  status ENUM('unused', 'used') DEFAULT 'unused',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_key_per_class (className, enrolKey)
);

-- Who used which key (so only that user can reuse it later if needed)
CREATE TABLE IF NOT EXISTS user_enrollments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  class_id INT NOT NULL,
  enrolKey VARCHAR(50) NOT NULL,
  status ENUM('active', 'promoted') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_user_class (user_id, class_id),
  FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

-- === PROGRESS TRACKING ===
-- A topic is considered complete if EITHER pdf_completed OR audio_completed is TRUE
CREATE TABLE IF NOT EXISTS user_topic_progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  class_id INT NOT NULL,
  topic_id INT NOT NULL,
  pdf_completed TINYINT(1) NOT NULL DEFAULT 0,
  audio_completed TINYINT(1) NOT NULL DEFAULT 0,
  completed_at TIMESTAMP NULL DEFAULT NULL,
  UNIQUE KEY uniq_progress (user_id, topic_id),
  FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
  FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE
);

-- === EXAM BANK ===

CREATE TABLE IF NOT EXISTS exam_questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  class_id INT NOT NULL,
  question TEXT NOT NULL,
  opt_a VARCHAR(500) NOT NULL,
  opt_b VARCHAR(500) NOT NULL,
  opt_c VARCHAR(500) NOT NULL,
  opt_d VARCHAR(500) NOT NULL,
  correct_opt ENUM('A','B','C','D') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS exam_attempts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  class_id INT NOT NULL,
  score INT NOT NULL, -- 0..100
  status ENUM('passed','failed') NOT NULL,
  attempted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS exam_attempt_answers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  attempt_id INT NOT NULL,
  question_id INT NOT NULL,
  chosen_opt ENUM('A','B','C','D') NOT NULL,
  is_correct TINYINT(1) NOT NULL,
  FOREIGN KEY (attempt_id) REFERENCES exam_attempts(id) ON DELETE CASCADE,
  FOREIGN KEY (question_id) REFERENCES exam_questions(id) ON DELETE CASCADE
);

-- === OPTIONAL SEED ===
INSERT IGNORE INTO classes (name, level, is_registration_required) VALUES
('Encounter', 1, 1),
('Transformation', 1, 0),
('Membership', 1, 0),
('Bethel Class', 2, 0),
('Servant''s Heart', 2, 0),
('Christology', 2, 0),
('Shepherd Class', 3, 0);

-- Add topics yourself (ensure order_index starts from 1 and increments)

-- 1. Teacher-Class Mapping (so each teacher sees only assigned classes)
CREATE TABLE teacher_class_map (
    id INT AUTO_INCREMENT PRIMARY KEY,
    teacher_id INT NOT NULL,
    class_id INT NOT NULL,
    FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
    UNIQUE KEY uniq_teacher_class (teacher_id,class_id)
);

-- 2. Physical Attendance Table
CREATE TABLE IF NOT EXISTS student_attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    class_id INT NOT NULL,
    attendance_date DATE NOT NULL,
    status ENUM('present','absent','unserious') DEFAULT 'present',
    recorded_by INT NOT NULL, -- teacher_id
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uniq_attendance (user_id, class_id, attendance_date),
    FOREIGN KEY (user_id) REFERENCES class_registrations(id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
    FOREIGN KEY (recorded_by) REFERENCES teachers(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    date DATE NOT NULL,
    status ENUM('present','absent') DEFAULT 'present',
    UNIQUE KEY uniq_student_date (student_id, date),
    FOREIGN KEY (student_id) REFERENCES class_registrations(id) ON DELETE CASCADE
);

-- 3. Teacher Login Already Exists (username/password) – password should be hashed
-- Add optional email/phone if needed
ALTER TABLE teachers
ADD COLUMN email VARCHAR(100) UNIQUE NULL,
ADD COLUMN phone VARCHAR(20) NULL;

-- 4. Optional: Reports Table (precompute weekly/monthly stats if needed)
CREATE TABLE IF NOT EXISTS reports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    report_type ENUM('weekly','monthly') NOT NULL,
    class_id INT NOT NULL,
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data JSON,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

-- Add who registered the student
ALTER TABLE class_registrations
ADD COLUMN registered_by INT NULL,  -- teacher_id who added the student
ADD FOREIGN KEY (registered_by) REFERENCES teachers(id) ON DELETE SET NULL;

ALTER TABLE class_registrations ADD COLUMN registered_by INT AFTER whatsapp;

-- Admin table
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL, -- hashed
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Teacher-Class mapping
CREATE TABLE IF NOT EXISTS teacher_class_map (
    id INT AUTO_INCREMENT PRIMARY KEY,
    teacher_id INT NOT NULL,
    class_id INT NOT NULL,
    UNIQUE KEY uniq_teacher_class (teacher_id,class_id),
    FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

-- Table for comments
CREATE TABLE video_comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    video_id INT NOT NULL,
    className VARCHAR(100) NOT NULL,
    commenter_name VARCHAR(100) NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (video_id) REFERENCES recorded_videos(id) ON DELETE CASCADE
);

- Table to track which student unlocked which class
CREATE TABLE unlocked_classes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_name VARCHAR(100) NOT NULL,
    className VARCHAR(100) NOT NULL,
    enrolKey VARCHAR(50) NOT NULL,
    unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP