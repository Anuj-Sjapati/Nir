// Inserts initial data: 1 admin, 1 consultant, 1 student, plus sample institution/course
const bcrypt = require('bcrypt');
const db = require('../config/db');

async function seed() {
  console.log('Seeding initial data...');

  const adminPass = await bcrypt.hash('admin123', 10);
  const consultPass = await bcrypt.hash('consult123', 10);
  const studentPass = await bcrypt.hash('student123', 10);

  // Users
  const admin = await db.query(
    "INSERT INTO users (name, email, password, role) VALUES ('Admin', 'admin@pl.com', $1, 'admin') RETURNING id",
    [adminPass]
  );
  const consultant = await db.query(
    "INSERT INTO users (name, email, password, role) VALUES ('Consult One', 'consultant@pl.com', $1, 'consultant') RETURNING id",
    [consultPass]
  );
  const student = await db.query(
    "INSERT INTO users (name, email, password, role) VALUES ('Student One', 'student@pl.com', $1, 'student') RETURNING id",
    [studentPass]
  );

  // Profiles
  await db.query(
    "INSERT INTO consultants (user_id, expertise, availability, bio) VALUES ($1, 'Visas, Admissions', 'Weekdays 9-5', 'Experienced education consultant.')",
    [consultant.rows[0].id]
  );
  await db.query(
    "INSERT INTO students (user_id, academic_history, qualifications, contact_info) VALUES ($1, 'High School A', 'IELTS 7.0', '555-1234')",
    [student.rows[0].id]
  );

  // Institutions and courses
  const inst = await db.query(
    "INSERT INTO institutions (name, location, contact_info) VALUES ('Global University', 'London', 'info@globalu.edu') RETURNING id"
  );
  await db.query(
    "INSERT INTO courses (institution_id, name, eligibility, fees, deadline) VALUES ($1, 'Computer Science BSc', 'Math required', 12000, NOW() + interval '90 days')",
    [inst.rows[0].id]
  );

  console.log('Seeding done.');
}

seed()
  .catch((err) => {
    console.error('Seeding error:', err);
    process.exitCode = 1;
  })
  .finally(() => db.pool.end());


